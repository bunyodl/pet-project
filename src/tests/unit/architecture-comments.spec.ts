/**
 * @jest-environment node
 */
/// <reference types="node" />
import {
    countsForBudget,
    listComments,
} from '../../../scripts/lib/comment-blocks.mjs';
import {
    FIX,
    findOffences,
    HINTS,
} from '../../../scripts/lib/comment-offences.mjs';
import { read, walk } from '../helpers/architecture';
import budgetJson from './comment-budget.json';
import offendersJson from './comment-offenders.json';

type Counts = Record<string, number>;
type Offence = { file: string; rule: string; line: number; text: string };
type Block = { startLine: number; lines: { text: string }[] };

const scoped = [...walk('src'), ...walk('app')].filter(
    file =>
        !file.startsWith('src/shared/api/generated/') &&
        !file.startsWith('src/tests/') &&
        file !== 'src/uniwind-types.d.ts',
);

const budgetBlocksByFile = new Map<string, Block[]>();
const offences: Offence[] = [];
for (const file of scoped) {
    const blocks = listComments(file, read(file));
    budgetBlocksByFile.set(file, blocks.filter(countsForBudget));
    for (const offence of findOffences(file, blocks)) {
        offences.push({ file, ...offence });
    }
}

const where = (file: string, block: Block) =>
    `${file}:${block.startLine} ${block.lines.map(line => line.text).join(' / ')}`;

function failIfAny(messages: string[]) {
    if (messages.length > 0) {
        throw new Error(`\n${messages.join('\n')}`);
    }
}

function checkedCounts(name: string, counts: unknown): Counts {
    const entries = Object.entries(counts as Counts);
    const bad = entries.filter(
        ([, count]) => !Number.isInteger(count) || count < 1,
    );
    if (bad.length > 0) {
        throw new Error(
            `${name}: every count is a whole number of 1 or more; delete an entry at 0. ${bad.map(([key]) => key).join(', ')}`,
        );
    }
    return Object.fromEntries(entries);
}

const budget = checkedCounts('comment-budget.json', budgetJson);
const allowedOffences = checkedCounts('comment-offenders.json', offendersJson);

const offencesByKey = new Map<string, Offence[]>();
for (const offence of offences) {
    const key = `${offence.file}::${offence.rule}`;
    offencesByKey.set(key, [...(offencesByKey.get(key) ?? []), offence]);
}

describe('architecture-comments', () => {
    it('has no comment that breaks the Never list (fix it, never add to the list)', () => {
        failIfAny(
            [...offencesByKey.entries()]
                .filter(
                    ([key, found]) =>
                        found.length > (allowedOffences[key] ?? 0),
                )
                .flatMap(([key, found]) => [
                    ...found.map(o => `${o.file}:${o.line} ${o.text}`),
                    `-> ${found.length} found, ${allowedOffences[key] ?? 0} allowed. ${HINTS[key.split('::')[1] as keyof typeof HINTS]}. ${FIX}`,
                ]),
        );
    });

    it('lists no offence that is already fixed (lower the number in comment-offenders.json)', () => {
        failIfAny(
            Object.entries(allowedOffences)
                .filter(
                    ([key, count]) =>
                        (offencesByKey.get(key)?.length ?? 0) < count,
                )
                .map(
                    ([key, count]) =>
                        `${key} lists ${count}, the code has ${offencesByKey.get(key)?.length ?? 0}: lower the number, delete the entry at 0. ${FIX}`,
                ),
        );
    });

    it('keeps every file within its comment budget (a file not listed has 0)', () => {
        failIfAny(
            scoped.flatMap(file => {
                const blocks = budgetBlocksByFile.get(file) ?? [];
                const allowed = budget[file] ?? 0;
                if (blocks.length <= allowed) return [];
                return [
                    ...blocks.map(block => where(file, block)),
                    `-> ${file} has ${blocks.length} comment blocks, budget ${allowed}. ${FIX}`,
                ];
            }),
        );
    });

    it('lists no budget above the real count (lower the number in comment-budget.json)', () => {
        failIfAny(
            Object.entries(budget)
                .filter(
                    ([file, count]) =>
                        (budgetBlocksByFile.get(file)?.length ?? 0) < count,
                )
                .map(
                    ([file, count]) =>
                        `${file} budget ${count}, the file has ${budgetBlocksByFile.get(file)?.length ?? 0} comment blocks (or is gone): lower the number, delete the entry at 0. ${FIX}`,
                ),
        );
    });
});

describe('comment parser and rules', () => {
    const rulesOf = (file: string, source: string) =>
        findOffences(file, listComments(file, source)).map(
            (offence: { rule: string }) => offence.rule,
        );

    it('ignores // inside strings, regexes, templates and JSX text', () => {
        const source = [
            "const url = 'https://a.b/c';",
            'const re = /[/]{2}x/;',
            'const t = `// not a comment`;',
            'const x = <Text>// shown on screen</Text>;',
        ].join('\n');
        expect(listComments('a.tsx', source)).toEqual([]);
    });

    it('finds each rule of the Never list', () => {
        expect(rulesOf('a.ts', `// ${'GM'}-12 and R85 like web\n`)).toEqual([
            'task-id',
            'ruling-id',
            'web-prod',
        ]);
        expect(
            rulesOf('a.ts', 'const x = 1;\n// API\n\n// -----\n\n// a();\n'),
        ).toEqual(['banner', 'banner', 'commented-out-code']);
        expect(rulesOf('a.ts', '/**\n * @param x\n */\nconst x = 1;')).toEqual([
            'jsdoc-tag',
        ]);
        expect(rulesOf('index.ts', '// why\nexport {};')).toEqual([
            'barrel-comment',
        ]);
        expect(rulesOf('a.type.ts', '// why\nexport {};')).toEqual([
            'type-file-comment',
        ]);
        expect(rulesOf('a.ts', '// a\n// b\n// c\n// d\nconst x = 1;')).toEqual(
            ['block-length'],
        );
        expect(rulesOf('a.ts', '// a\n// b\n// c\n\nconst x = 1;')).toEqual([
            'header-length',
        ]);
    });

    it('lets directives and links through but counts nothing else for free', () => {
        const [directive, link, plain] = listComments(
            'a.ts',
            '// biome-ignore lint/x: reason\n\n// https://x.y/1\n\n// plain\nconst x = 1;',
        );
        expect(
            [directive, link, plain].map(block => countsForBudget(block)),
        ).toEqual([false, false, true]);
    });
});
