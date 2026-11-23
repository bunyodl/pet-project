// Refreshes src/tests/unit/comment-budget.json and comment-offenders.json after
// comments were removed, or after new files landed. Prints every change.
// An existing entry only goes down; one the code now exceeds stays and is reported.
// Usage: node scripts/comment-lists.mjs   (pnpm comments:lists)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { countsForBudget, listComments } from './lib/comment-blocks.mjs';
import { findOffences } from './lib/comment-offences.mjs';
import { scopedFiles } from './lib/comment-scope.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const listsDir = path.join(root, 'src/tests/unit');

function found() {
    const budget = {};
    const offences = {};
    for (const file of scopedFiles(root)) {
        const blocks = listComments(
            file,
            fs.readFileSync(path.join(root, file), 'utf8'),
        );
        const counted = blocks.filter(countsForBudget).length;
        if (counted > 0) {
            budget[file] = counted;
        }
        for (const { rule } of findOffences(file, blocks)) {
            const key = `${file}::${rule}`;
            offences[key] = (offences[key] ?? 0) + 1;
        }
    }
    return { budget, offences };
}

function refresh(name, now) {
    const listFile = path.join(listsDir, name);
    const old = JSON.parse(fs.readFileSync(listFile, 'utf8'));
    const next = {};
    let refused = 0;
    for (const key of [
        ...new Set([...Object.keys(old), ...Object.keys(now)]),
    ].sort()) {
        const was = old[key];
        const count = now[key] ?? 0;
        if (was === undefined) {
            console.log(`${name}: new ${key} = ${count}`);
            next[key] = count;
        } else if (count > was) {
            console.log(
                `${name}: NOT RAISED ${key} stays ${was}, code has ${count}`,
            );
            next[key] = was;
            refused++;
        } else {
            if (count < was) {
                console.log(`${name}: ${key} ${was} -> ${count || 'removed'}`);
            }
            if (count > 0) {
                next[key] = count;
            }
        }
    }
    fs.writeFileSync(listFile, `${JSON.stringify(next, null, 4)}\n`);
    return refused;
}

const now = found();
const refused =
    refresh('comment-budget.json', now.budget) +
    refresh('comment-offenders.json', now.offences);
console.log(
    refused > 0
        ? `${refused} entr${refused === 1 ? 'y' : 'ies'} not raised: the spec will fail until the comments go.`
        : 'Lists are up to date.',
);
