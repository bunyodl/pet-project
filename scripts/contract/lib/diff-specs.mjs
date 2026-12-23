// Structural diff of two OpenAPI documents limited to the app's operations,
// with every $ref resolved. Ported from GM-008a's
// reference/api/tools/diff-specs.mjs.

const DOC_KEYS = new Set([
    'description',
    'summary',
    'example',
    'examples',
    'title',
    'operationId',
    'tags',
    'externalDocs',
    'deprecated',
]);

/**
 * @typedef {{
 *   path: string,
 *   kind: 'ref-name' | 'only-in-a' | 'only-in-b' | 'value' | 'type',
 *   a: unknown,
 *   b: unknown,
 * }} Difference
 */

function resolveRef(doc, ref) {
    return ref
        .slice(2)
        .split('/')
        .reduce((node, key) => node?.[key.replace(/~1/g, '/').replace(/~0/g, '~')], doc);
}

// Sibling keys next to a $ref (allowed by some generators) are merged in.
function mergeSiblings(resolved, original) {
    const { $ref, ...rest } = original;
    return Object.keys(rest).length ? { ...resolved, ...rest } : resolved;
}

const isObject = value => typeof value === 'object' && value !== null;
const refOf = value => (isObject(value) ? value.$ref : undefined);
const isBranch = (a, b) => isObject(a) && isObject(b) && Array.isArray(a) === Array.isArray(b);

function leafDifference(a, b, at) {
    if (a === undefined || b === undefined) {
        return { path: at, kind: a === undefined ? 'only-in-b' : 'only-in-a', a, b };
    }
    if (!isObject(a) || !isObject(b)) {
        return JSON.stringify(a) === JSON.stringify(b) ? null : { path: at, kind: 'value', a, b };
    }
    return { path: at, kind: 'type', a, b };
}

// Both trees are walked in parallel. A reference cycle is cut by
// remembering the (refA, refB) pairs already on the current path.
function walkRef(walker, { a, b, at, seen }) {
    const refA = refOf(a);
    const refB = refOf(b);
    const key = `${refA}|${refB}`;
    if (seen.has(key)) {
        return;
    }
    if (refA !== refB) {
        walker.differences.push({
            path: at,
            kind: 'ref-name',
            a: refA,
            b: refB,
        });
    }
    walk(walker, {
        a: refA ? mergeSiblings(resolveRef(walker.docA, refA), a) : a,
        b: refB ? mergeSiblings(resolveRef(walker.docB, refB), b) : b,
        at,
        seen: new Set(seen).add(key),
    });
}

function walk(walker, { a, b, at, seen }) {
    if (a === undefined && b === undefined) {
        return;
    }
    walker.nodes++;
    if (refOf(a) || refOf(b)) {
        walkRef(walker, { a, b, at, seen });
        return;
    }
    if (!isBranch(a, b)) {
        const difference = leafDifference(a, b, at);
        if (difference) {
            walker.differences.push(difference);
        }
        return;
    }
    for (const key of new Set([...Object.keys(a), ...Object.keys(b)])) {
        walk(walker, { a: a[key], b: b[key], at: `${at}/${key}`, seen });
    }
}

/**
 * @param {any} docA
 * @param {any} docB
 * @param {Array<{ method: string, path: string }>} operations
 * @returns {{ nodes: number, differences: Difference[] }}
 */
export function diffSpecs(docA, docB, operations) {
    /** @type {{ docA: any, docB: any, nodes: number, differences: Difference[] }} */
    const walker = { docA, docB, nodes: 0, differences: [] };
    const start = (a, b, at) => walk(walker, { a, b, at, seen: new Set() });
    for (const { method, path } of operations) {
        start(
            docA.paths?.[path]?.[method],
            docB.paths?.[path]?.[method],
            `${method.toUpperCase()} ${path}`,
        );
    }
    start(docA.security, docB.security, 'security(global)');
    start(
        docA.components?.securitySchemes,
        docB.components?.securitySchemes,
        'components/securitySchemes',
    );
    return { nodes: walker.nodes, differences: walker.differences };
}

/**
 * A documentation change or a pure $ref rename is a warning; every other
 * difference fails the check.
 * @param {Difference} difference
 * @param {{ a: string, b: string }} [names] the two documents' names
 * @returns {{ severity: 'warning' | 'failed', label: string }}
 */
export function classifyDifference({ path, kind }, names = { a: 'prod', b: 'dev' }) {
    if (DOC_KEYS.has(path.split('/').pop() ?? '')) {
        return { severity: 'warning', label: 'documentation-only' };
    }
    if (kind === 'ref-name') {
        return { severity: 'warning', label: 'documentation-only (rename)' };
    }
    if (kind === 'only-in-a') {
        return { severity: 'failed', label: `only in ${names.a}` };
    }
    if (kind === 'only-in-b') {
        return { severity: 'failed', label: `only in ${names.b}` };
    }
    return { severity: 'failed', label: 'changed' };
}
