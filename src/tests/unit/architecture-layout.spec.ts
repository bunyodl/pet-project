/**
 * @jest-environment node
 */
/// <reference types="node" />
import { countProblems, listProblems, loadJson } from '../helpers/allow-lists';
import { countComponents } from '../helpers/count-components';
import {
    findLayoutViolations,
    LAYOUT_FIXES,
    type LayoutRule,
} from '../helpers/layout-violations';
import { sourceFiles } from '../helpers/source-tree';

const LIST_FILE = 'src/tests/unit/layout-allowlist.json';
const COMPONENT_FIX =
    'one component per .tsx: move each extra component into its own file next to it';

type LayoutList = Record<LayoutRule, string[]> & {
    components: Record<string, number>;
};

const allowed = loadJson<LayoutList>(LIST_FILE);
const found = findLayoutViolations();
const rules = Object.keys(LAYOUT_FIXES) as LayoutRule[];

const componentFiles = sourceFiles.filter(
    file =>
        file.endsWith('.tsx') &&
        !file.startsWith('src/tests/') &&
        !file.startsWith('src/shared/ui/') &&
        !file.startsWith('app/dev/') &&
        !file.endsWith('.d.ts'),
);

describe('architecture layout and naming', () => {
    it('keeps the allow-list sections to the rules, nothing else', () => {
        expect(Object.keys(allowed).sort()).toEqual(
            [...rules, 'components'].sort(),
        );
    });

    it.each(rules)('%s', rule => {
        expect(
            listProblems(
                found[rule],
                allowed[rule],
                LAYOUT_FIXES[rule],
                LIST_FILE,
            ),
        ).toEqual([]);
    });

    it('has one component per .tsx file', () => {
        const counts: Record<string, number> = {};
        for (const file of componentFiles) {
            const count = countComponents(file);
            if (count > 1) counts[file] = count;
        }
        expect(
            countProblems(counts, allowed.components, COMPONENT_FIX, LIST_FILE),
        ).toEqual([]);
    });
});
