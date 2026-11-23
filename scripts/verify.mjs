// The check every agent runs before handing work over: format + lint,
// types, tests, all inside one shared `checks` slot.
// Usage: pnpm verify [jest arguments, e.g. spec files]
import { createRequire } from 'node:module';
import path from 'node:path';

import { runCommand, withSlot } from './with-slot.mjs';

const require = createRequire(import.meta.url);

function binOf(packageName, binName) {
    const manifestPath = require.resolve(`${packageName}/package.json`);
    const { bin } = require(manifestPath);
    const relative = typeof bin === 'string' ? bin : bin[binName];
    return path.join(path.dirname(manifestPath), relative);
}

const jestArgs = process.argv.slice(2).filter(arg => arg !== '--');

const steps = [
    [
        'biome',
        [binOf('@biomejs/biome', 'biome'), 'check', '--error-on-warnings', '.'],
    ],
    ['tsc', [binOf('typescript', 'tsc'), '--noEmit']],
    ['jest', [binOf('jest', 'jest'), '--maxWorkers=2', ...jestArgs]],
];

const results = await withSlot('checks', 3, async () => {
    const codes = [];
    for (const [name, args] of steps) {
        console.log(`\n> ${name}`);
        codes.push([name, await runCommand('node', args)]);
    }
    return codes;
});

console.log('');
for (const [name, code] of results) {
    console.log(`${name}: ${code === 0 ? 'ok' : 'FAILED'}`);
}
process.exit(results.every(([, code]) => code === 0) ? 0 : 1);
