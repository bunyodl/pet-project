// Exports the web preview into dist/ (one bundle at a time, via the slot).
import fs from 'node:fs';

import { previewExportEnv } from './lib/preview/export-env.mjs';
import { runCommand } from './with-slot.mjs';

let defaults;
try {
    defaults = previewExportEnv(process.env);
} catch (error) {
    console.error(error.message);
    process.exit(1);
}

fs.rmSync('dist', { recursive: true, force: true });
const code = await runCommand(
    'node',
    [
        'scripts/with-slot.mjs',
        'bundle',
        '1',
        '--',
        'npx',
        'expo',
        'export',
        '--platform',
        'web',
        '--output-dir',
        'dist',
    ],
    { env: { ...process.env, ...defaults } },
);
process.exit(code);
