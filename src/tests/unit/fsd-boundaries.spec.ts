/**
 * @jest-environment node
 */
// tsconfig limits global types to jest; this Node-side test needs Node's.
/// <reference types="node" />
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

// Biome's --stdin-file-path mode prints no diagnostics, so the fixtures are
// written to a temp folder next to a copy of this repo's biome.json and
// linted there with the JSON reporter.
const repoRoot = path.resolve(__dirname, '../../..');
const biomeBin = path.join(
    path.dirname(require.resolve('@biomejs/biome/package.json')),
    'bin',
    'biome',
);

const fixtures: Record<string, string> = {
    'src/shared/lib/uses-entity.ts': "import { x } from '@/entities/x';",
    'src/features/a/deep-import.ts': "import { x } from '@/entities/x/api/y';",
    'src/features/a/barrel-import.ts': "import { x } from '@/entities/x';",
};

type Diagnostic = {
    category: string;
    severity: string;
    location?: { path?: unknown };
};

let dir: string;
// Files with a Feature-Sliced import *error*.
let restricted: string[];

beforeAll(() => {
    dir = fs.mkdtempSync(path.join(os.tmpdir(), 'fsd-boundaries-'));
    fs.copyFileSync(
        path.join(repoRoot, 'biome.json'),
        path.join(dir, 'biome.json'),
    );
    for (const [file, importLine] of Object.entries(fixtures)) {
        fs.mkdirSync(path.dirname(path.join(dir, file)), { recursive: true });
        fs.writeFileSync(
            path.join(dir, file),
            `${importLine}\n\nexport const y = x;\n`,
        );
    }

    const result = spawnSync(
        process.execPath,
        [biomeBin, 'lint', '--reporter=json', '--vcs-enabled=false', '.'],
        { cwd: dir, encoding: 'utf8' },
    );
    const report: { diagnostics: Diagnostic[] } = JSON.parse(result.stdout);
    restricted = report.diagnostics
        .filter(
            d =>
                d.category === 'lint/style/noRestrictedImports' &&
                d.severity === 'error',
        )
        .map(d => String(d.location?.path).replaceAll('\\', '/'));
}, 60_000);

afterAll(() => {
    fs.rmSync(dir, { recursive: true, force: true });
});

describe('Feature-Sliced import boundaries (biome.json)', () => {
    it('rejects shared importing an entity', () => {
        expect(restricted).toContain('src/shared/lib/uses-entity.ts');
    });

    it('rejects a feature deep-importing an entity', () => {
        expect(restricted).toContain('src/features/a/deep-import.ts');
    });

    it('allows a feature importing an entity barrel', () => {
        expect(restricted).not.toContain('src/features/a/barrel-import.ts');
    });
});
