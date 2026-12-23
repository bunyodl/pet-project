// Finds the recorded API responses by folder convention and validates the
// success responses against the production schema of their operation.
// Layout: <dir>/<entity>/<operation>/<case>.json (RULINGS R13); with `flat`,
// <dir>/<operation>/<case>.json. No index file is read.
import fs from 'node:fs';
import path from 'node:path';

import Ajv from 'ajv';
import addFormats from 'ajv-formats';

import { worstStatus } from './cli.mjs';
import { successResponseSchema, toStrictJsonSchema } from './strict-schema.mjs';

export const ENTITIES = ['event', 'fighter', 'organization', 'region', 'prediction', 'user'];

/**
 * @typedef {{ name: string, entity: string, method: string, path: string }}
 *   Operation
 * @typedef {{ operation: string, caseName: string, file: string,
 *   body: unknown }} Fixture
 * @typedef {{ fixture: string, path: string, kind: string, note?: string }}
 *   KnownGap
 * @typedef {{ fixture: string, path: string, kind: string, detail: string }}
 *   Mismatch
 */

const listDir = dir =>
    fs.readdirSync(dir, { withFileTypes: true }).sort((x, y) => x.name.localeCompare(y.name));

const toPosix = file => file.split(path.sep).join('/');

function readCases({ dir, operation, label }, found) {
    for (const entry of listDir(dir)) {
        const where = `${label}/${entry.name}`;
        if (!entry.isFile() || !entry.name.endsWith('.json')) {
            found.problems.push(`${where}: not a <case>.json file`);
            continue;
        }
        const file = path.join(dir, entry.name);
        let body;
        try {
            body = JSON.parse(fs.readFileSync(file, 'utf8'));
        } catch (error) {
            found.problems.push(`${where}: not valid JSON (${error.message})`);
            continue;
        }
        found.fixtures.push({
            operation,
            caseName: entry.name.slice(0, -'.json'.length),
            file: toPosix(file),
            body,
        });
    }
}

function readFlat(dir, byName, found) {
    for (const top of listDir(dir)) {
        if (!top.isDirectory()) {
            continue;
        }
        if (byName.has(top.name)) {
            readCases(
                { dir: path.join(dir, top.name), operation: top.name, label: top.name },
                found,
            );
        } else {
            found.ignored.push(`${top.name}/ (not an operation in operations.json)`);
        }
    }
}

function operationDirProblem(entity, entry, operation) {
    const where = `${entity}/${entry.name}`;
    if (!entry.isDirectory()) {
        return `${where}: a file outside an operation folder`;
    }
    if (!operation) {
        return `${where}/: not an operation of ${entity} in operations.json`;
    }
    if (operation.entity !== entity) {
        return `${where}/: belongs under ${operation.entity}/, not ${entity}/`;
    }
    return null;
}

function readByEntity(dir, byName, found) {
    for (const top of listDir(dir)) {
        if (!top.isDirectory() || !ENTITIES.includes(top.name)) {
            continue;
        }
        for (const entry of listDir(path.join(dir, top.name))) {
            const problem = operationDirProblem(top.name, entry, byName.get(entry.name));
            if (problem) {
                found.problems.push(problem);
                continue;
            }
            readCases(
                {
                    dir: path.join(dir, top.name, entry.name),
                    operation: entry.name,
                    label: `${top.name}/${entry.name}`,
                },
                found,
            );
        }
    }
}

/**
 * @param {string} dir
 * @param {Operation[]} operations
 * @param {{ flat?: boolean }} [options]
 * @returns {{ fixtures: Fixture[], problems: string[], ignored: string[] }}
 */
export function discoverFixtures(dir, operations, { flat = false } = {}) {
    if (!fs.existsSync(dir) || !fs.statSync(dir).isDirectory()) {
        return {
            fixtures: [],
            problems: [`missing fixtures folder ${dir}`],
            ignored: [],
        };
    }
    /** @type {{ fixtures: Fixture[], problems: string[], ignored: string[] }} */
    const found = { fixtures: [], problems: [], ignored: [] };
    const byName = new Map(operations.map(op => [op.name, op]));
    if (flat) {
        readFlat(dir, byName, found);
    } else {
        readByEntity(dir, byName, found);
    }
    return found;
}

const isEnvelope = body =>
    typeof body === 'object' &&
    body !== null &&
    !Array.isArray(body) &&
    'code' in body &&
    'data' in body &&
    'timestamp' in body;

/**
 * An error response is not validated: its file name starts with `error-`,
 * or it is an envelope whose code is 400 or more.
 * @param {string} caseName
 * @param {unknown} body
 */
export function isErrorFixture(caseName, body) {
    return (
        caseName.startsWith('error-') ||
        (isEnvelope(body) && typeof body.code === 'number' && body.code >= 400)
    );
}

// Array indices become `*`, so one pattern covers every item of a list.
const toPattern = pointer =>
    pointer
        .split('/')
        .map(segment => (/^\d+$/.test(segment) ? '*' : segment))
        .join('/');

const valueAt = (data, pointer) =>
    pointer
        .split('/')
        .slice(1)
        .reduce((node, key) => node?.[key.replace(/~1/g, '/').replace(/~0/g, '~')], data);

/**
 * Ajv errors as one mismatch per (path, kind). Errors that only restate a
 * child error (anyOf, the `null` branch of a nullable reference) are dropped.
 * @param {string} fixture `<operation>/<case>`
 * @param {import('ajv').ErrorObject[]} errors
 * @param {unknown} data
 * @returns {Mismatch[]}
 */
export function toMismatches(fixture, errors, data) {
    const found = new Map();
    for (const error of errors) {
        const mismatch = describeError(error, data);
        if (mismatch) {
            const key = `${mismatch.path}|${mismatch.kind}`;
            if (!found.has(key)) {
                found.set(key, { fixture, ...mismatch });
            }
        }
    }
    return [...found.values()];
}

function describeError({ keyword, instancePath, params, message }, data) {
    const value = valueAt(data, instancePath);
    switch (keyword) {
        case 'additionalProperties':
            return {
                path: toPattern(`${instancePath}/${params.additionalProperty}`),
                kind: 'undocumented-field',
                detail: 'not in the production schema',
            };
        case 'required':
            return {
                path: toPattern(`${instancePath}/${params.missingProperty}`),
                kind: 'missing-required',
                detail: 'required by the production schema, not sent',
            };
        case 'format':
            return {
                path: toPattern(instancePath),
                kind: 'format',
                detail: `${JSON.stringify(value)} ${message}`,
            };
        case 'type':
        case 'enum':
            if (keyword === 'type' && params.type === 'null') {
                return null;
            }
            return {
                path: toPattern(instancePath),
                kind: value === null ? 'nullable' : 'type',
                detail: `${JSON.stringify(value)} ${message}`,
            };
        case 'anyOf':
        case 'oneOf':
        case 'allOf':
        case 'if':
            return null;
        default:
            return {
                path: toPattern(instancePath),
                kind: keyword,
                detail: `${JSON.stringify(value)} ${message}`,
            };
    }
}

// `*` in a pattern matches any one segment.
const segmentsMatch = (pattern, actual) => {
    const want = pattern.split('/');
    const have = actual.split('/');
    return (
        want.length === have.length &&
        want.every((segment, i) => segment === '*' || segment === have[i])
    );
};

/**
 * @param {KnownGap} gap
 * @param {Mismatch} mismatch
 */
export function gapCovers(gap, mismatch) {
    return (
        gap.kind === mismatch.kind &&
        segmentsMatch(gap.fixture, mismatch.fixture) &&
        segmentsMatch(gap.path, mismatch.path)
    );
}

function createValidatorFor(spec) {
    const ajv = new Ajv({ strict: false, allErrors: true, logger: false });
    addFormats(ajv);
    const validators = new Map();
    return operation => {
        if (!validators.has(operation.name)) {
            const schema = successResponseSchema(spec, operation);
            validators.set(
                operation.name,
                schema ? ajv.compile(toStrictJsonSchema(spec, schema)) : null,
            );
        }
        return validators.get(operation.name);
    };
}

function checkFixtures(fixtures, byName, validatorFor) {
    const counts = {
        found: fixtures.length,
        checked: 0,
        errors: 0,
        skipped: 0,
    };
    /** @type {Map<string, string[]>} */
    const skipped = new Map();
    /** @type {Mismatch[]} */
    const mismatches = [];
    for (const fixture of fixtures) {
        const id = `${fixture.operation}/${fixture.caseName}`;
        if (isErrorFixture(fixture.caseName, fixture.body)) {
            counts.errors++;
            continue;
        }
        const operation = byName.get(fixture.operation);
        const validate = operation ? validatorFor(operation) : null;
        if (!validate) {
            counts.skipped++;
            skipped.set(fixture.operation, [
                ...(skipped.get(fixture.operation) ?? []),
                fixture.caseName,
            ]);
            continue;
        }
        counts.checked++;
        const data = isEnvelope(fixture.body) ? fixture.body.data : fixture.body;
        if (!validate(data)) {
            mismatches.push(...toMismatches(id, validate.errors ?? [], data));
        }
    }
    return { counts, skipped, mismatches };
}

function describeRun({ counts, skipped, mismatches }, { ignored, problems }, { unknown, stale }) {
    return [
        `${counts.found} fixtures found, ${counts.checked} checked, ` +
            `${counts.errors + counts.skipped} skipped ` +
            `(${counts.errors} error responses, ${counts.skipped} without a ` +
            `schema); ${mismatches.length - unknown.length} mismatches are ` +
            `known gaps, ${unknown.length} new, ${stale.length} stale gaps`,
        ...ignored.map(entry => `ignored: ${entry}`),
        ...[...skipped].map(
            ([operation, cases]) => `skipped: no schema: ${operation} (${cases.join(', ')})`,
        ),
        ...problems,
        ...unknown.map(m => `new mismatch: ${m.fixture} ${m.path} [${m.kind}] ${m.detail}`),
        ...stale.map(
            gap =>
                `stale gap: ${gap.fixture} ${gap.path} [${gap.kind}] no longer ` +
                'occurs: remove it from known-gaps.json',
        ),
    ];
}

/**
 * The `responses` step: discovers the fixtures, validates every success
 * response against the production schema and compares the mismatches with
 * the known gaps.
 * @param {{
 *   spec: any,
 *   operations: Operation[],
 *   fixturesDir: string,
 *   flat?: boolean,
 *   knownGaps: KnownGap[],
 * }} input
 * @returns {{ status: import('./cli.mjs').StepStatus, details: string[],
 *   counts: { found: number, checked: number, errors: number,
 *     skipped: number }, unknown: Mismatch[], stale: KnownGap[] }}
 */
export function validateFixtures({ spec, operations, fixturesDir, flat = false, knownGaps }) {
    const discovered = discoverFixtures(fixturesDir, operations, { flat });
    const byName = new Map(operations.map(op => [op.name, op]));
    const run = checkFixtures(discovered.fixtures, byName, createValidatorFor(spec));
    const { counts, mismatches } = run;
    const unknown = mismatches.filter(mismatch => !knownGaps.some(gap => gapCovers(gap, mismatch)));
    const stale = knownGaps.filter(gap => !mismatches.some(mismatch => gapCovers(gap, mismatch)));
    const details = describeRun(run, discovered, { unknown, stale });
    const status = worstStatus([
        discovered.problems.length || unknown.length ? 'FAILED' : 'ok',
        stale.length ? 'warning' : 'ok',
    ]);
    return { status, details, counts, unknown, stale };
}
