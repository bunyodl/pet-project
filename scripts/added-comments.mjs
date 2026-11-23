// Lists every comment a branch adds, for the reviewer's question on each:
// could the code say it instead? does a translation still match the code?
// Usage: node scripts/added-comments.mjs <base>   (always exits 0)
import { execFileSync } from 'node:child_process';

import { listComments } from './lib/comment-blocks.mjs';

const GENERATED = 'src/shared/api/generated/';

function git(...args) {
    return execFileSync('git', args, {
        encoding: 'utf8',
        stdio: ['ignore', 'pipe', 'pipe'],
        maxBuffer: 64 * 1024 * 1024,
    });
}

function addedLines(base, file) {
    const added = new Set();
    const hunks = git('diff', '-U0', `${base}...HEAD`, '--', file).matchAll(
        /^@@ -\S+ \+(\d+)(?:,(\d+))? @@/gm,
    );
    for (const [, start, count] of hunks) {
        for (let i = 0; i < Number(count ?? 1); i++) {
            added.add(Number(start) + i);
        }
    }
    return added;
}

function main(base) {
    if (!base) {
        console.log(
            'Usage: node scripts/added-comments.mjs <base>, e.g. origin/main',
        );
        return;
    }
    try {
        git('rev-parse', '--verify', '--quiet', `${base}^{commit}`);
    } catch {
        console.log(
            `Base "${base}" is not a commit here (git fetch it, or give a branch, tag or sha).`,
        );
        return;
    }
    const files = git(
        'diff',
        '--name-only',
        '--diff-filter=AM',
        `${base}...HEAD`,
    )
        .split('\n')
        .filter(file => /\.tsx?$/.test(file) && !file.startsWith(GENERATED));
    let total = 0;
    for (const file of files) {
        const added = addedLines(base, file);
        const text = git('show', `HEAD:${file}`);
        for (const block of listComments(file, text)) {
            const touched = block.physical.some(line => added.has(line.line));
            if (!touched) {
                continue;
            }
            total++;
            const tag = block.directive ? ' [directive]' : '';
            const body = block.lines.map(line => line.text).join(' / ');
            console.log(`${file}:${block.startLine}${tag} ${body}`);
        }
    }
    console.log(`\n${total} comment block(s) added or changed since ${base}.`);
}

try {
    main(process.argv[2]);
} catch (error) {
    console.log(`Could not list comments: ${error.message}`);
}
