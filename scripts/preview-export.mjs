// Exports the web preview into dist/ (one bundle at a time, via the slot).
import { spawn } from 'node:child_process';
import fs from 'node:fs';

import { previewExportEnv } from './lib/preview/export-env.mjs';

let defaults;
try {
    defaults = previewExportEnv(process.env);
} catch (error) {
    console.error(error.message);
    process.exit(1);
}

fs.rmSync('dist', { recursive: true, force: true });
const child = spawn(
    process.execPath,
    [
        'scripts/with-slot.mjs',
        'bundle',
        '1',
        '--',
        'node',
        'node_modules/expo/bin/cli',
        'export',
        '--platform',
        'web',
        '--output-dir',
        'dist',
    ],
    {
        env: { ...process.env, ...defaults },
        stdio: ['inherit', 'pipe', 'pipe'],
    },
);
// Shows the output as it comes and keeps it for the check below.
let log = '';
child.stdout.on('data', chunk => {
    log += chunk;
    process.stdout.write(chunk);
});
child.stderr.on('data', chunk => {
    log += chunk;
    process.stderr.write(chunk);
});
const code = await new Promise(resolve => child.on('close', resolve));
// Node sometimes crashes on exit after a complete export (Windows
// 0xC0000005), so the output decides, not the exit code.
if (!log.includes('Exported:') || !fs.existsSync('dist/index.html')) {
    const tail = log.trimEnd().split('\n').slice(-15);
    console.error(`\nexport failed (exit ${code}):\n  ${tail.join('\n  ')}`);
    process.exit(1);
}
process.exit(0);
