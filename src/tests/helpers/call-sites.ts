/// <reference types="node" />
import * as ts from 'typescript';

import { read, walk } from './architecture';

export const appFiles = [...walk('src'), ...walk('app')].filter(
    file => !file.startsWith('src/tests/') && !file.endsWith('.d.ts'),
);

function calleeMatches(callee: ts.Expression, names: readonly string[]) {
    if (ts.isIdentifier(callee)) {
        return names.includes(callee.text);
    }
    if (!ts.isPropertyAccessExpression(callee)) {
        return false;
    }
    if (names.includes(callee.name.text)) {
        return true;
    }
    return ts.isIdentifier(callee.expression) ? names.includes(callee.expression.text) : false;
}

export function countCalls(file: string, names: readonly string[]): number {
    const source = ts.createSourceFile(
        file,
        read(file),
        ts.ScriptTarget.Latest,
        true,
        file.endsWith('x') ? ts.ScriptKind.TSX : ts.ScriptKind.TS,
    );
    let count = 0;
    const visit = (node: ts.Node) => {
        if (ts.isCallExpression(node) && calleeMatches(node.expression, names)) {
            count += 1;
        }
        ts.forEachChild(node, visit);
    };
    visit(source);
    return count;
}

export function callsByFile(
    names: readonly string[],
    skip: (file: string) => boolean = () => false,
): Record<string, number> {
    const counts: Record<string, number> = {};
    for (const file of appFiles) {
        if (skip(file)) {
            continue;
        }
        const count = countCalls(file, names);
        if (count > 0) {
            counts[file] = count;
        }
    }
    return counts;
}

export function loadCountList(file: string): Record<string, number> {
    const list: unknown = JSON.parse(read(file));
    const isCounts =
        typeof list === 'object' &&
        list !== null &&
        !Array.isArray(list) &&
        Object.values(list).every(value => typeof value === 'number');
    if (!isCounts) {
        throw new Error(`${file} must be a JSON object of file to count`);
    }
    return list as Record<string, number>;
}

export function countViolations(
    found: Record<string, number>,
    allowed: Record<string, number>,
    fix: string,
): { tooMany: string[]; stale: string[] } {
    const tooMany = Object.entries(found)
        .filter(([file, count]) => count > (allowed[file] ?? 0))
        .map(([file, count]) => `${file}: ${count} found, ${allowed[file] ?? 0} allowed. ${fix}`);
    const stale = Object.entries(allowed)
        .filter(([file, count]) => (found[file] ?? 0) < count)
        .map(
            ([file, count]) =>
                `${file}: list says ${count}, file has ${found[file] ?? 0}. Lower or delete the entry.`,
        );
    return { tooMany, stale };
}
