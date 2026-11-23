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
    'src/features/a/deep-api.ts': "import { x } from '@/entities/x/api/y';",
    'src/features/a/deep-model.ts': "import { x } from '@/entities/x/model/y';",
    'src/features/a/deep-config.ts':
        "import { x } from '@/entities/x/config/y';",
    'src/features/a/deep-types.ts': "import { x } from '@/entities/x/types/y';",
    'src/features/a/barrel-import.ts': "import { x } from '@/entities/x';",
    'src/widgets/a/deep-feature.ts': "import { x } from '@/features/x/ui/y';",
    'src/widgets/a/barrel-feature.ts': "import { x } from '@/features/x';",
    'src/views/a/deep-widget.ts': "import { x } from '@/widgets/x/model/y';",
    'src/views/a/barrel-widget.ts': "import { x } from '@/widgets/x';",
    'src/views/a/group-widget-root.ts':
        "import { x } from '@/widgets/prediction/event-list';",
    'src/views/a/group-widget-deep.ts':
        "import { x } from '@/widgets/prediction/event-list/ui/y';",
    'app/deep-view.ts': "import { x } from '@/views/x/ui/y';",
    'app/barrel-view.ts': "import { x } from '@/views/x';",
    'app/group-view-root.ts': "import { x } from '@/views/auth/sign-in';",
    'app/group-view-deep.ts': "import { x } from '@/views/auth/sign-in/ui/y';",
    'src/app-shell/a/deep-entity.ts': "import { x } from '@/entities/x/lib/y';",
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

const blocked = [
    'src/shared/lib/uses-entity.ts',
    'src/features/a/deep-api.ts',
    'src/features/a/deep-model.ts',
    'src/features/a/deep-config.ts',
    'src/features/a/deep-types.ts',
    'src/widgets/a/deep-feature.ts',
    'src/views/a/deep-widget.ts',
    'src/views/a/group-widget-deep.ts',
    'app/deep-view.ts',
    'app/group-view-deep.ts',
    'src/app-shell/a/deep-entity.ts',
];

const allowed = [
    'src/features/a/barrel-import.ts',
    'src/widgets/a/barrel-feature.ts',
    'src/views/a/barrel-widget.ts',
    'src/views/a/group-widget-root.ts',
    'app/barrel-view.ts',
    'app/group-view-root.ts',
];

describe('Feature-Sliced import boundaries (biome.json)', () => {
    it.each(blocked)('rejects %s', file => {
        expect(restricted).toContain(file);
    });

    it.each(allowed)('allows %s', file => {
        expect(restricted).not.toContain(file);
    });
});
