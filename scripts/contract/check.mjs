// pnpm contract:check [--specs <dir>] [--fixtures <dir>] [--flat]
//                     [--skip-backend-branches]
// Runs every step, prints `<step>: ok | FAILED | warning` with details, and
// exits 1 when a step failed, 2 on a usage or credentials problem.
// Without --specs it fetches production's and dev's OpenAPI documents with
// GREYBALL_SWAGGER_PROD_AUTH / GREYBALL_SWAGGER_DEV_AUTH; with it, it reads
// spec.prod.json and spec.dev.json from that folder and sends nothing.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { compareBranchTrees, readBranchTrees, runGh } from './lib/branches.mjs';
import {
    EXIT_FAILED,
    EXIT_USAGE,
    formatStep,
    parseContractArgs,
    UsageError,
    worstStatus,
} from './lib/cli.mjs';
import { classifyDifference, diffSpecs } from './lib/diff-specs.mjs';
import { validateFixtures } from './lib/fixtures.mjs';
import { generateTypes, normaliseLineEndings } from './lib/generate-types.mjs';
import { findProductionHostUses } from './lib/prod-host.mjs';
import { loadSpecs } from './lib/specs.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(here, '../..');
const readJson = file => JSON.parse(fs.readFileSync(file, 'utf8'));
const show = value => {
    const text = JSON.stringify(value) ?? 'undefined';
    return text.length > 160 ? `${text.slice(0, 157)}...` : text;
};

let args;
let specs;
try {
    args = parseContractArgs(process.argv.slice(2), [
        'specs',
        'fixtures',
        'flat',
        'skip-backend-branches',
    ]);
    specs = await loadSpecs({
        names: ['prod', 'dev'],
        specsDir: args.specsDir,
    });
} catch (error) {
    console.error(`contract:check: ${error.message}`);
    process.exit(error instanceof UsageError ? EXIT_USAGE : EXIT_FAILED);
}
const { prod, dev } = specs;
const { operations } = readJson(
    path.join(repoRoot, 'src/shared/api/operations.json'),
);

const steps = {
    operations: () => {
        const missing = operations.filter(
            ({ method, path: p }) => !prod.paths?.[p]?.[method],
        );
        return {
            status: missing.length ? 'FAILED' : 'ok',
            details: [
                `${operations.length - missing.length} of ${operations.length} ` +
                    'operations exist in the production document',
                ...missing.map(
                    op =>
                        `missing: ${op.name} ${op.method.toUpperCase()} ${op.path}`,
                ),
            ],
        };
    },
    'prod-vs-dev': () => {
        const { nodes, differences } = diffSpecs(prod, dev, operations);
        const classified = differences.map(difference => ({
            difference,
            ...classifyDifference(difference),
        }));
        return {
            status: worstStatus(
                classified.map(({ severity }) =>
                    severity === 'failed' ? 'FAILED' : 'warning',
                ),
            ),
            details: [
                `${operations.length} operations, ${nodes} nodes compared, ` +
                    `${differences.length} differences`,
                ...classified.map(
                    ({ difference: d, label }) =>
                        `[${label}] ${d.path}: ` +
                        `prod ${show(d.a)} -> dev ${show(d.b)}`,
                ),
            ],
        };
    },
    'types-fresh': async () => {
        const committedFile = path.join(
            repoRoot,
            'src/shared/api/generated/api.prod.d.ts',
        );
        if (!fs.existsSync(committedFile)) {
            return {
                status: 'FAILED',
                details: ['api.prod.d.ts is missing: run pnpm contract:types'],
            };
        }
        const committed = normaliseLineEndings(
            fs.readFileSync(committedFile, 'utf8'),
        );
        const fresh = await generateTypes(prod);
        return fresh === committed
            ? {
                  status: 'ok',
                  details: ['api.prod.d.ts matches the production document'],
              }
            : {
                  status: 'FAILED',
                  details: [
                      "production's document changed since the types were " +
                          'generated; run pnpm contract:types and review',
                  ],
              };
    },
    'backend-branches': async () => {
        if (args.skipBackendBranches) {
            return {
                status: 'warning',
                details: ['skipped (--skip-backend-branches)'],
            };
        }
        return compareBranchTrees(await readBranchTrees(runGh));
    },
    responses: () => {
        const knownGaps = readJson(path.join(here, 'known-gaps.json')).gaps;
        return validateFixtures({
            spec: prod,
            operations,
            fixturesDir:
                args.fixturesDir ?? path.join(repoRoot, 'src/tests/fixtures'),
            flat: args.flat,
            knownGaps,
        });
    },
    'prod-host': () => {
        const uses = findProductionHostUses(repoRoot);
        return {
            status: uses.length ? 'FAILED' : 'ok',
            details: uses.length
                ? uses.map(
                      ({ file, line }) =>
                          `${file}:${line} names the production API host ` +
                          'outside the allowed locations',
                  )
                : [
                      'the production API host is named only in allowed locations',
                  ],
        };
    },
};

let failed = false;
for (const [name, run] of Object.entries(steps)) {
    let result;
    try {
        result = await run();
    } catch (error) {
        result = { status: 'FAILED', details: [`error: ${error.message}`] };
    }
    failed ||= result.status === 'FAILED';
    console.log(
        formatStep({ name, status: result.status, details: result.details }),
    );
}
process.exitCode = failed ? EXIT_FAILED : 0;
