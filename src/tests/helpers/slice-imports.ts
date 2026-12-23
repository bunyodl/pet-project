/// <reference types="node" />
import fs from 'node:fs';
import path from 'node:path';

import * as ts from 'typescript';

import { read, repoRoot } from './architecture';
import { appFiles } from './call-sites';

const nestedSlice = /^src\/((?:entities|features|widgets|views)\/[^/]+)/;
const extensions = ['.ts', '.tsx', '/index.ts', '/index.tsx'];

export function sliceOf(file: string): string {
    if (file.startsWith('app/')) {
        return 'app';
    }
    if (file.startsWith('src/shared/')) {
        return 'shared';
    }
    if (file.startsWith('src/app-shell/')) {
        return 'app-shell';
    }
    return nestedSlice.exec(file)?.[1] ?? file;
}

function specifiersOf(file: string): string[] {
    const source = ts.createSourceFile(
        file,
        read(file),
        ts.ScriptTarget.Latest,
        true,
        file.endsWith('x') ? ts.ScriptKind.TSX : ts.ScriptKind.TS,
    );
    const found: string[] = [];
    const visit = (node: ts.Node) => {
        if (
            (ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) &&
            node.moduleSpecifier &&
            ts.isStringLiteral(node.moduleSpecifier)
        ) {
            found.push(node.moduleSpecifier.text);
        }
        if (
            ts.isCallExpression(node) &&
            (node.expression.kind === ts.SyntaxKind.ImportKeyword ||
                (ts.isIdentifier(node.expression) && node.expression.text === 'require'))
        ) {
            const [argument] = node.arguments;
            if (argument && ts.isStringLiteral(argument)) {
                found.push(argument.text);
            }
        }
        ts.forEachChild(node, visit);
    };
    visit(source);
    return found;
}

function resolveSpecifier(specifier: string, from: string): string | null {
    let base: string;
    if (specifier.startsWith('@/')) {
        base = `src/${specifier.slice(2)}`;
    } else if (specifier.startsWith('.')) {
        base = path.posix.join(path.posix.dirname(from), specifier);
    } else {
        return null;
    }
    for (const extension of ['', ...extensions]) {
        const candidate = `${base}${extension}`;
        const absolute = path.join(repoRoot, candidate);
        if (fs.existsSync(absolute) && fs.statSync(absolute).isFile()) {
            return candidate;
        }
    }
    return null;
}

export function slicesImportingEachFile(): Record<string, Set<string>> {
    const importers: Record<string, Set<string>> = {};
    for (const file of appFiles) {
        for (const specifier of specifiersOf(file)) {
            const target = resolveSpecifier(specifier, file);
            if (!target) {
                continue;
            }
            importers[target] ??= new Set();
            importers[target].add(sliceOf(file));
        }
    }
    return importers;
}
