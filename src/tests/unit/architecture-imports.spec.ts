/**
 * @jest-environment node
 */
/// <reference types="node" />
import { newViolations, read, staleEntries, walk } from '../helpers/architecture';
import {
    crossSliceLayers,
    exportedNames,
    isTest,
    layerOf,
    referencesIn,
    resolveTarget,
    rootIndexOf,
    rootless,
    sliceDirs,
    sliceOf,
    unrootedChildren,
} from '../helpers/imports';

interface AllowLists {
    sameLayerImports: string[];
    leavingRelativeImports: string[];
    missingRoots: string[];
    unusedBarrelExports: string[];
}
const allowed: AllowLists = JSON.parse(read('src/tests/unit/imports-allowlist.json'));

const files = [...walk('src'), ...walk('app')];
const sourceFiles = files.filter(file => !isTest(file));

type Used = Map<string, Set<string> | 'all'>;

function leavingImports(file: string, own: string): string[] {
    return referencesIn(file)
        .filter(({ spec }) => spec.startsWith('.'))
        .filter(({ spec }) => {
            const target = resolveTarget(file, spec) as string;
            return target !== own && !target.startsWith(`${own}/`);
        })
        .map(({ spec }) => `${file} -> ${spec}`);
}

function importedSlice(file: string, spec: string, own: string | undefined): string | undefined {
    const target = resolveTarget(file, spec)?.replace(/\/index$/, '');
    const slice = target && sliceDirs.find(dir => dir === target);
    return slice && slice !== own ? slice : undefined;
}

function recordUse(used: Used, slice: string, names: string[] | 'all'): void {
    const seen = used.get(slice);
    if (seen === 'all') {
        return;
    }
    used.set(slice, names === 'all' ? 'all' : new Set([...(seen ?? []), ...names]));
}

describe('architecture imports', () => {
    it('has no import of a sibling slice in the same layer', () => {
        const found = new Set<string>();
        for (const file of sourceFiles) {
            const own = sliceOf(file);
            if (!own || !crossSliceLayers.includes(layerOf(own))) {
                continue;
            }
            for (const { spec } of referencesIn(file)) {
                const target = resolveTarget(file, spec);
                const other =
                    target && sliceDirs.find(dir => target === dir || target.startsWith(`${dir}/`));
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
        const found = new Set(
            sourceFiles.flatMap(file => {
                const own = sliceOf(file);
                return own ? leavingImports(file, own) : [];
            }),
        );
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
        const used: Used = new Map();
        for (const file of sourceFiles) {
            const own = sliceOf(file);
            for (const { spec, names } of referencesIn(file)) {
                const slice = importedSlice(file, spec, own);
                if (slice) {
                    recordUse(used, slice, names);
                }
            }
        }
        const unused = sliceDirs.flatMap(dir => {
            const index = rootIndexOf(dir);
            const seen = used.get(dir);
            if (seen === 'all') {
                return [];
            }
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
