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
    ['index.ts', 'index.tsx'].some(name => fs.existsSync(path.join(repoRoot, dir, name)));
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
        if (!groups) {
            rootless.push(dir);
        }
        for (const child of children) {
            if (hasIndex(child)) {
                sliceDirs.push(child);
            } else {
                unrootedChildren.push(child);
            }
        }
    }
}

export const sliceOf = (file: string) => sliceDirs.find(dir => file.startsWith(`${dir}/`));

export interface Reference {
    spec: string;
    names: string[] | 'all';
}

function importReference(node: ts.ImportDeclaration, spec: string): Reference {
    const clause = node.importClause;
    const bindings = clause?.namedBindings;
    if (bindings && ts.isNamespaceImport(bindings)) {
        return { spec, names: 'all' };
    }
    const names = clause?.name ? ['default'] : [];
    if (bindings && ts.isNamedImports(bindings)) {
        names.push(...bindings.elements.map(el => (el.propertyName ?? el.name).text));
    }
    return { spec, names };
}

function exportReference(node: ts.ExportDeclaration, spec: string): Reference {
    const clause = node.exportClause;
    const names =
        clause && ts.isNamedExports(clause)
            ? clause.elements.map(el => (el.propertyName ?? el.name).text)
            : 'all';
    return { spec, names };
}

function referenceOf(node: ts.Statement): Reference | undefined {
    if (ts.isImportDeclaration(node) && ts.isStringLiteral(node.moduleSpecifier)) {
        return importReference(node, node.moduleSpecifier.text);
    }
    if (
        ts.isExportDeclaration(node) &&
        node.moduleSpecifier &&
        ts.isStringLiteral(node.moduleSpecifier)
    ) {
        return exportReference(node, node.moduleSpecifier.text);
    }
    return undefined;
}

export function referencesIn(file: string): Reference[] {
    const source = ts.createSourceFile(file, read(file), ts.ScriptTarget.Latest, true);
    return source.statements.flatMap(node => referenceOf(node) ?? []);
}

export function resolveTarget(file: string, spec: string): string | undefined {
    if (spec.startsWith('@/')) {
        return `src/${spec.slice(2)}`;
    }
    if (spec.startsWith('.')) {
        return path.posix.join(path.posix.dirname(file), spec);
    }
    return undefined;
}

function declaredExportNames(node: ts.Statement): string[] {
    const mods = ts.canHaveModifiers(node) ? (ts.getModifiers(node) ?? []) : [];
    if (!mods.some(m => m.kind === ts.SyntaxKind.ExportKeyword)) {
        return [];
    }
    if (mods.some(m => m.kind === ts.SyntaxKind.DefaultKeyword)) {
        return ['default'];
    }
    if (ts.isVariableStatement(node)) {
        return node.declarationList.declarations.flatMap(decl =>
            ts.isIdentifier(decl.name) ? [decl.name.text] : [],
        );
    }
    if ('name' in node && ts.isIdentifier(node.name as ts.Node)) {
        return [(node.name as ts.Identifier).text];
    }
    return [];
}

function exportNamesOf(node: ts.Statement): string[] {
    if (ts.isExportDeclaration(node) && node.exportClause) {
        return ts.isNamedExports(node.exportClause)
            ? node.exportClause.elements.map(el => el.name.text)
            : [];
    }
    if (ts.isExportAssignment(node)) {
        return ['default'];
    }
    return declaredExportNames(node);
}

export function exportedNames(index: string): string[] {
    const source = ts.createSourceFile(index, read(index), ts.ScriptTarget.Latest, true);
    return source.statements.flatMap(exportNamesOf);
}

export function rootIndexOf(dir: string): string | undefined {
    return ['index.ts', 'index.tsx'].find(name => fs.existsSync(path.join(repoRoot, dir, name)));
}
