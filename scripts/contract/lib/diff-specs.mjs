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
        .reduce(
            (node, key) => node?.[key.replace(/~1/g, '/').replace(/~0/g, '~')],
            doc,
        );
}

// Sibling keys next to a $ref (allowed by some generators) are merged in.
function mergeSiblings(resolved, original) {
    const { $ref, ...rest } = original;
    return Object.keys(rest).length ? { ...resolved, ...rest } : resolved;
}

const isObject = value => typeof value === 'object' && value !== null;

/**
 * @param {any} docA
 * @param {any} docB
 * @param {Array<{ method: string, path: string }>} operations
 * @returns {{ nodes: number, differences: Difference[] }}
 */
export function diffSpecs(docA, docB, operations) {
    let nodes = 0;
    /** @type {Difference[]} */
    const differences = [];

    // Both trees are walked in parallel. A reference cycle is cut by
    // remembering the (refA, refB) pairs already on the current path.
    function walk(a, b, at, seen) {
        if (a === undefined && b === undefined) {
            return;
        }
        nodes++;
        const refA = isObject(a) ? a.$ref : undefined;
        const refB = isObject(b) ? b.$ref : undefined;
        if (refA || refB) {
            const key = `${refA}|${refB}`;
            if (seen.has(key)) {
                return;
            }
            const nextSeen = new Set(seen).add(key);
            if (refA !== refB) {
                differences.push({
                    path: at,
                    kind: 'ref-name',
                    a: refA,
                    b: refB,
                });
            }
            const resolvedA = refA
                ? mergeSiblings(resolveRef(docA, refA), a)
                : a;
            const resolvedB = refB
                ? mergeSiblings(resolveRef(docB, refB), b)
                : b;
            walk(resolvedA, resolvedB, at, nextSeen);
            return;
        }
        if (a === undefined || b === undefined) {
            differences.push({
                path: at,
                kind: a === undefined ? 'only-in-b' : 'only-in-a',
                a,
                b,
            });
            return;
        }
        if (!isObject(a) || !isObject(b)) {
            if (JSON.stringify(a) !== JSON.stringify(b)) {
                differences.push({ path: at, kind: 'value', a, b });
            }
            return;
        }
        if (Array.isArray(a) !== Array.isArray(b)) {
            differences.push({ path: at, kind: 'type', a, b });
            return;
        }
        for (const key of new Set([...Object.keys(a), ...Object.keys(b)])) {
            walk(a[key], b[key], `${at}/${key}`, seen);
        }
    }

    for (const { method, path } of operations) {
        walk(
            docA.paths?.[path]?.[method],
            docB.paths?.[path]?.[method],
            `${method.toUpperCase()} ${path}`,
            new Set(),
        );
    }
    walk(docA.security, docB.security, 'security(global)', new Set());
    walk(
        docA.components?.securitySchemes,
        docB.components?.securitySchemes,
        'components/securitySchemes',
        new Set(),
    );
    return { nodes, differences };
}

/**
 * A documentation change or a pure $ref rename is a warning; every other
 * difference fails the check.
 * @param {Difference} difference
 * @param {{ a: string, b: string }} [names] the two documents' names
 * @returns {{ severity: 'warning' | 'failed', label: string }}
 */
export function classifyDifference(
    { path, kind },
    names = { a: 'prod', b: 'dev' },
) {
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
