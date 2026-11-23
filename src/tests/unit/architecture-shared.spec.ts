/**
 * @jest-environment node
 */
/// <reference types="node" />
import { read, walk } from '../helpers/architecture';
import { slicesImportingEachFile } from '../helpers/slice-imports';

const skippedFolders = ['ui', 'types', 'assets', 'config'];
const exemptPaths = [
    'src/shared/api/mock/',
    'src/shared/hooks/use-now.ts',
    'src/shared/hooks/use-hardware-back.ts',
    'src/shared/hooks/use-loop-animation.ts',
];

function loadUsers(file: string): Record<string, string> {
    const list: unknown = JSON.parse(read(file));
    if (typeof list !== 'object' || list === null || Array.isArray(list)) {
        throw new Error(`${file} must be a JSON object of file: slice`);
    }
    return Object.fromEntries(
        Object.entries(list).map(([key, value]) => [key, String(value)]),
    );
}

describe('architecture shared', () => {
    const importers = slicesImportingEachFile();
    const checked = walk('src/shared').filter(
        file =>
            !file.endsWith('.d.ts') &&
            !skippedFolders.some(folder =>
                file.startsWith(`src/shared/${folder}/`),
            ) &&
            !exemptPaths.some(path => file.startsWith(path)),
    );
    const usersOf = (file: string) => [...(importers[file] ?? [])].sort();
    const used = Object.fromEntries(checked.map(file => [file, usersOf(file)]));
    const allowed = loadUsers('src/tests/unit/shared-allowlist.json');

    it('keeps in shared only files that two or more slices import', () => {
        const offenders = checked
            .filter(file => used[file].length < 2)
            .filter(file => !(file in allowed))
            .map(
                file =>
                    `${file}: used by ${used[file].join(', ') || 'none'}; move it into the slice that uses it, or delete it if unused`,
            );
        expect(offenders).toEqual([]);
    });

    it('lists no file that a second slice now uses or that is gone', () => {
        const stale = Object.entries(allowed)
            .filter(
                ([file, slice]) =>
                    !(file in used) ||
                    used[file].length > 1 ||
                    (used[file].join(', ') || 'none') !== slice,
            )
            .map(
                ([file]) =>
                    `${file}: remove its entry from shared-allowlist.json`,
            );
        expect(stale).toEqual([]);
    });
});
