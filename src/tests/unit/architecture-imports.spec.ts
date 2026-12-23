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
        const found = new Set<string>();
        for (const file of sourceFiles) {
            const own = sliceOf(file);
            if (!own) {
                continue;
            }
            for (const { spec } of referencesIn(file)) {
                if (!spec.startsWith('.')) {
                    continue;
                }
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
                const target = resolveTarget(file, spec)?.replace(/\/index$/, '');
                const slice = target && sliceDirs.find(dir => dir === target);
                if (!slice || slice === own) {
                    continue;
                }
                const seen = used.get(slice);
                if (seen === 'all') {
                    continue;
                }
                if (names === 'all') {
                    used.set(slice, 'all');
                } else {
                    used.set(slice, new Set([...(seen ?? []), ...names]));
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
