/**
 * @jest-environment node
 */
/// <reference types="node" />
import { countProblems, loadJson } from '../helpers/allow-lists';
import { lineCount, sourceFiles } from '../helpers/source-tree';

const LIST_FILE = 'src/tests/unit/size-allowlist.json';
const MAX_LINES = 150;
const APP_MAX_LINES = 40;
const KIT_MAX_LINES = 150;

type SizeList = {
    files: Record<string, number>;
    app: Record<string, number>;
    kit: Record<string, number>;
};

const FIXES = {
    files: `at most ${MAX_LINES} lines: split by job into files in a folder; the top file only wires`,
    app: `a route file is at most ${APP_MAX_LINES} lines: move the screen into src/views/<screen>/ and render it from the route`,
    kit: `a kit file is at most ${KIT_MAX_LINES} lines: split the family into one file per part`,
};

const allowed = loadJson<SizeList>(LIST_FILE);

const checked = sourceFiles.filter(
    file =>
        !file.endsWith('.d.ts') &&
        !file.startsWith('src/tests/') &&
        !file.startsWith('src/shared/api/generated/') &&
        !file.startsWith('app/dev/'),
);

function over(files: string[], limit: number): Record<string, number> {
    const counts: Record<string, number> = {};
    for (const file of files) {
        const lines = lineCount(file);
        if (lines > limit) counts[file] = lines;
    }
    return counts;
}

describe('architecture size', () => {
    it('keeps the allow-list sections to the rules, nothing else', () => {
        expect(Object.keys(allowed).sort()).toEqual(['app', 'files', 'kit']);
    });

    it.each([
        [
            'files',
            MAX_LINES,
            (file: string) =>
                file.startsWith('src/') && !file.startsWith('src/shared/ui/'),
        ],
        ['app', APP_MAX_LINES, (file: string) => file.startsWith('app/')],
        [
            'kit',
            KIT_MAX_LINES,
            (file: string) => file.startsWith('src/shared/ui/'),
        ],
    ] as const)('%s stay within the line limit', (section, limit, inScope) => {
        const counts = over(checked.filter(inScope), limit);
        expect(
            countProblems(counts, allowed[section], FIXES[section], LIST_FILE),
        ).toEqual([]);
    });
});
