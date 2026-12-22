/**
 * @jest-environment node
 */
/// <reference types="node" />
import {
    newViolations,
    read,
    staleEntries,
    walk,
} from '../helpers/architecture';

// Each list holds today's violations; it only shrinks. Entries leave it when
// the named refactor task fixes the file, and the test then forces the removal.

// Refactor B2: comment removal pass.
const taskIdFiles = [
    'src/tests/unit/auth-client.spec.ts',
    'src/tests/unit/fixtures.spec.ts',
    'src/tests/unit/with-slot.spec.ts',
];

const taskIdPattern = /GM-\d+/;

const files = [...walk('src'), ...walk('app')].filter(
    file => file !== 'src/tests/unit/architecture.spec.ts',
);

describe('architecture', () => {
    const barrels = files.filter(
        file =>
            /^src\/shared\/.*\/index\.tsx?$/.test(file) ||
            /^src\/shared\/index\.tsx?$/.test(file),
    );
    const crossImports = files
        .filter(file => file.startsWith('src/entities/'))
        .flatMap(file => {
            const own = file.split('/')[2];
            const matches = read(file).matchAll(
                /from '@\/entities\/([a-z-]+)/g,
            );
            return [...matches]
                .filter(match => match[1] !== own)
                .map(
                    match =>
                        `${file.replace('src/entities/', '')} -> ${match[1]}`,
                );
        });
    const taskIds = files.filter(file => taskIdPattern.test(read(file)));

    it('has no index file in src/shared (import the file itself)', () => {
        expect(barrels).toEqual([]);
    });

    it('has no entity importing another entity (move shared types down)', () => {
        expect(
            [...new Set(crossImports)].map(
                found =>
                    `${found}: entities must not import each other; lift the shared part into shared`,
            ),
        ).toEqual([]);
    });

    it('has no task ids in code (comments say nothing about tickets)', () => {
        expect(
            newViolations(taskIds, taskIdFiles, 'remove the ticket id'),
        ).toEqual([]);
        expect(staleEntries(taskIds, taskIdFiles)).toEqual([]);
    });
});
