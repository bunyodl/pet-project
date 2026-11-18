// `prepare` script: installs the lefthook git hooks after `pnpm install`.
// pnpm-workspace.yaml denies lefthook's own postinstall, so this does it.
// Skipped in CI and outside a git checkout; never fails the install.
import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import path from 'node:path';

const isEnabled = value => Boolean(value) && value !== '0' && value !== 'false';

function main() {
    if (isEnabled(process.env.CI)) {
        return;
    }
    const inGit = spawnSync('git', ['rev-parse', '--is-inside-work-tree'], {
        encoding: 'utf8',
    });
    if (inGit.status !== 0 || inGit.stdout.trim() !== 'true') {
        console.log('install-hooks: not a git checkout, hooks skipped.');
        return;
    }
    const require = createRequire(import.meta.url);
    const manifestPath = require.resolve('lefthook/package.json');
    const { bin } = require(manifestPath);
    const lefthookBin = path.join(path.dirname(manifestPath), bin.lefthook);
    const result = spawnSync(process.execPath, [lefthookBin, 'install'], {
        stdio: 'inherit',
    });
    if (result.status !== 0) {
        console.warn(
            'install-hooks: `lefthook install` failed; run it by hand.',
        );
    }
}

try {
    main();
} catch (error) {
    console.warn(`install-hooks: skipped (${error.message}).`);
}
