// Renders every route under the native Jest preset with Reanimated's phone-side
// CSS validation and fails on any thrown error or console error/warning that
// is not allow-listed. Not part of verify or CI; run it on main on a timer.
// Usage: pnpm check:native
import fs from 'node:fs';
import { createRequire } from 'node:module';
import os from 'node:os';
import path from 'node:path';

import { runCommand, withSlot } from './with-slot.mjs';

const require = createRequire(import.meta.url);
const jestBin = path.join(
    path.dirname(require.resolve('jest/package.json')),
    'bin/jest.js',
);
const reportFile = path.join(os.tmpdir(), `check-native-${process.pid}.json`);

const code = await withSlot('checks', 3, () =>
    runCommand('node', [
        jestBin,
        '--config',
        'jest.native.config.js',
        '--maxWorkers=1',
        '--json',
        `--outputFile=${reportFile}`,
    ]),
);

const report = fs.existsSync(reportFile)
    ? JSON.parse(fs.readFileSync(reportFile, 'utf8'))
    : { testResults: [] };
fs.rmSync(reportFile, { force: true });

console.log('');
for (const file of report.testResults) {
    for (const test of file.assertionResults) {
        const route = test.title;
        console.log(
            `${test.status === 'passed' ? 'ok    ' : 'FAILED'} ${route}`,
        );
    }
}
console.log(
    code === 0
        ? '\ncheck:native: every screen rendered without errors'
        : '\ncheck:native: FAILED (errors above)',
);
process.exit(code === 0 ? 0 : 1);
