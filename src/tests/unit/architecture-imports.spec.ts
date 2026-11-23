/**
 * @jest-environment node
 */
/// <reference types="node" />
import fs from 'node:fs';
import path from 'node:path';

import ts from 'typescript';

import {
    newViolations,
    read,
    repoRoot,
    staleEntries,
    walk,
} from '../helpers/architecture';

type AllowLists = {
    sameLayerImports: string[];
    leavingRelativeImports: string[];
    missingRoots: string[];
    unusedBarrelExports: string[];
};
const allowed: AllowLists = JSON.parse(
    read('src/tests/unit/imports-allowlist.json'),
);

const sliceLayers = ['entities', 'features', 'widgets', 'views'];
const crossSliceLayers = ['features', 'widgets', 'views'];
const layerOf = (dir: string) => dir.split('/')[1] ?? '';
const isTest = (file: string) => file.startsWith('src/tests/');
const hasIndex = (dir: string) =>
    ['index.ts', 'index.tsx'].some(name =>
        fs.existsSync(path.join(repoRoot, dir, name)),
    );
const subDirs = (dir: string) =>
    fs
        .readdirSync(path.join(repoRoot, dir), { withFileTypes: true })
        .filter(entry => entry.isDirectory())
        .map(entry => `${dir}/${entry.name}`);

const sliceDirs: string[] = [];
const rootless: string[] = [];
const unrootedChildren: string[] = [];
for (const layer of sliceLayers) {
    for (const dir of subDirs(`src/${layer}`)) {
        if (hasIndex(dir)) {
            sliceDirs.push(dir);
            continue;
        }
        rootless.push(dir);
        for (const child of subDirs(dir)) {
            if (hasIndex(child)) sliceDirs.push(child);
            else unrootedChildren.push(child);
        }
    }
}

const sliceOf = (file: string) =>
    sliceDirs.find(dir => file.startsWith(`${dir}/`));

type Reference = { spec: string; names: string[] | 'all' };

function referencesIn(file: string): Reference[] {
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

function resolveTarget(file: string, spec: string): string | undefined {
    if (spec.startsWith('@/')) return `src/${spec.slice(2)}`;
    if (spec.startsWith('.')) {
        return path.posix.join(path.posix.dirname(file), spec);
    }
    return undefined;
}

function exportedNames(index: string): string[] {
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

const files = [...walk('src'), ...walk('app')];
const sourceFiles = files.filter(file => !isTest(file));

describe('architecture imports', () => {
    it('has no import of a sibling slice in the same layer', () => {
        const found = new Set<string>();
        for (const file of sourceFiles) {
            const own = sliceOf(file);
            if (!own || !crossSliceLayers.includes(layerOf(own))) continue;
            for (const { spec } of referencesIn(file)) {
                const target = resolveTarget(file, spec);
                const other =
                    target &&
                    sliceDirs.find(
                        dir => target === dir || target.startsWith(`${dir}/`),
                    );
                if (other && other !== own && layerOf(other) === layerOf(own)) {
                    found.add(`${file} -> ${other}`);
                }
            }
        }
        const list = [...found];
        expect(
            newViolations(
                list,
                allowed.sameLayerImports,
                'a slice must not import a sibling slice: lift the shared part into shared, or pass it in as a prop',
            ),
        ).toEqual([]);
        expect(staleEntries(list, allowed.sameLayerImports)).toEqual([]);
    });

    it('has no relative import that leaves its slice', () => {
        const found = new Set<string>();
        for (const file of sourceFiles) {
            const own = sliceOf(file);
            if (!own) continue;
            for (const { spec } of referencesIn(file)) {
                if (!spec.startsWith('.')) continue;
                const target = resolveTarget(file, spec) as string;
                if (target !== own && !target.startsWith(`${own}/`)) {
                    found.add(`${file} -> ${spec}`);
                }
            }
        }
        const list = [...found];
        expect(
            newViolations(
                list,
                allowed.leavingRelativeImports,
                'a relative import must stay inside its slice: import the other slice through its root index (@/<layer>/<slice>) or move the shared part to shared',
            ),
        ).toEqual([]);
        expect(staleEntries(list, allowed.leavingRelativeImports)).toEqual([]);
    });

    it('gives every slice a root index', () => {
        const missing = [...rootless, ...unrootedChildren];
        expect(
            newViolations(
                missing,
                allowed.missingRoots,
                'add an index.ts that exports the slice public API; a folder that only groups sub-slices gives each sub-slice its own index.ts',
            ),
        ).toEqual([]);
        expect(staleEntries(missing, allowed.missingRoots)).toEqual([]);
    });

    it('exports from a slice root only what another slice imports', () => {
        const used = new Map<string, Set<string> | 'all'>();
        for (const file of sourceFiles) {
            const own = sliceOf(file);
            for (const { spec, names } of referencesIn(file)) {
                const target = resolveTarget(file, spec)?.replace(
                    /\/index$/,
                    '',
                );
                const slice = target && sliceDirs.find(dir => dir === target);
                if (!slice || slice === own) continue;
                const seen = used.get(slice);
                if (seen === 'all') continue;
                if (names === 'all') used.set(slice, 'all');
                else used.set(slice, new Set([...(seen ?? []), ...names]));
            }
        }
        const unused = sliceDirs.flatMap(dir => {
            const index = ['index.ts', 'index.tsx'].find(name =>
                fs.existsSync(path.join(repoRoot, dir, name)),
            );
            const seen = used.get(dir);
            if (seen === 'all') return [];
            return exportedNames(`${dir}/${index}`)
                .filter(name => !seen?.has(name))
                .map(name => `${dir}: ${name}`);
        });
        expect(
            newViolations(
                unused,
                allowed.unusedBarrelExports,
                "remove the export from the slice's index, or import it from the slice that needs it",
            ),
        ).toEqual([]);
        expect(staleEntries(unused, allowed.unusedBarrelExports)).toEqual([]);
    });
});
