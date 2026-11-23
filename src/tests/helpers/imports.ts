/// <reference types="node" />
import fs from 'node:fs';
import path from 'node:path';

import ts from 'typescript';

import { read, repoRoot } from './architecture';

const sliceLayers = ['entities', 'features', 'widgets', 'views'];
export const crossSliceLayers = ['features', 'widgets', 'views'];
export const layerOf = (dir: string) => dir.split('/')[1] ?? '';
export const isTest = (file: string) => file.startsWith('src/tests/');
export const hasIndex = (dir: string) =>
    ['index.ts', 'index.tsx'].some(name =>
        fs.existsSync(path.join(repoRoot, dir, name)),
    );
const subDirs = (dir: string) =>
    fs
        .readdirSync(path.join(repoRoot, dir), { withFileTypes: true })
        .filter(entry => entry.isDirectory())
        .map(entry => `${dir}/${entry.name}`);

export const sliceDirs: string[] = [];
export const rootless: string[] = [];
export const unrootedChildren: string[] = [];
for (const layer of sliceLayers) {
    for (const dir of subDirs(`src/${layer}`)) {
        if (hasIndex(dir)) {
            sliceDirs.push(dir);
            continue;
        }
        const children = subDirs(dir);
        const groups = children.some(hasIndex);
        if (!groups) rootless.push(dir);
        for (const child of children) {
            if (hasIndex(child)) sliceDirs.push(child);
            else unrootedChildren.push(child);
        }
    }
}

export const sliceOf = (file: string) =>
    sliceDirs.find(dir => file.startsWith(`${dir}/`));

export type Reference = { spec: string; names: string[] | 'all' };

export function referencesIn(file: string): Reference[] {
    const source = ts.createSourceFile(
        file,
        read(file),
        ts.ScriptTarget.Latest,
        true,
    );
    const found: Reference[] = [];
    for (const node of source.statements) {
        if (
            ts.isImportDeclaration(node) &&
            ts.isStringLiteral(node.moduleSpecifier)
        ) {
            const clause = node.importClause;
            const bindings = clause?.namedBindings;
            const names: string[] = [];
            if (clause?.name) names.push('default');
            if (bindings && ts.isNamedImports(bindings)) {
                for (const el of bindings.elements) {
                    names.push((el.propertyName ?? el.name).text);
                }
            }
            const all = bindings && ts.isNamespaceImport(bindings);
            found.push({
                spec: node.moduleSpecifier.text,
                names: all ? 'all' : names,
            });
        } else if (
            ts.isExportDeclaration(node) &&
            node.moduleSpecifier &&
            ts.isStringLiteral(node.moduleSpecifier)
        ) {
            const clause = node.exportClause;
            const names =
                clause && ts.isNamedExports(clause)
                    ? clause.elements.map(
                          el => (el.propertyName ?? el.name).text,
                      )
                    : 'all';
            found.push({ spec: node.moduleSpecifier.text, names });
        }
    }
    return found;
}

export function resolveTarget(file: string, spec: string): string | undefined {
    if (spec.startsWith('@/')) return `src/${spec.slice(2)}`;
    if (spec.startsWith('.')) {
        return path.posix.join(path.posix.dirname(file), spec);
    }
    return undefined;
}

export function exportedNames(index: string): string[] {
    const source = ts.createSourceFile(
        index,
        read(index),
        ts.ScriptTarget.Latest,
        true,
    );
    const names: string[] = [];
    for (const node of source.statements) {
        if (ts.isExportDeclaration(node) && node.exportClause) {
            if (ts.isNamedExports(node.exportClause)) {
                names.push(
                    ...node.exportClause.elements.map(el => el.name.text),
                );
            }
        } else if (ts.isExportAssignment(node)) {
            names.push('default');
        } else if (ts.canHaveModifiers(node)) {
            const mods = ts.getModifiers(node) ?? [];
            if (!mods.some(m => m.kind === ts.SyntaxKind.ExportKeyword))
                continue;
            if (mods.some(m => m.kind === ts.SyntaxKind.DefaultKeyword)) {
                names.push('default');
            } else if (ts.isVariableStatement(node)) {
                for (const decl of node.declarationList.declarations) {
                    if (ts.isIdentifier(decl.name)) names.push(decl.name.text);
                }
            } else if (
                'name' in node &&
                ts.isIdentifier(node.name as ts.Node)
            ) {
                names.push((node.name as ts.Identifier).text);
            }
        }
    }
    return names;
}

export function rootIndexOf(dir: string): string | undefined {
    return ['index.ts', 'index.tsx'].find(name =>
        fs.existsSync(path.join(repoRoot, dir, name)),
    );
}
