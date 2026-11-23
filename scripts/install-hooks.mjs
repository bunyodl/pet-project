// `prepare` script: installs the lefthook git hooks after `pnpm install`.
// pnpm-workspace.yaml denies lefthook's own postinstall, so this does it.
// Skipped in CI and outside a git checkout; never fails the install.
// A linked worktree shares its hooks with the main checkout, so it installs
// them pointing at the main checkout's lefthook, never at itself.
import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import path from 'node:path';

const isEnabled = value => Boolean(value) && value !== '0' && value !== 'false';

function git(...args) {
    return spawnSync('git', args, { encoding: 'utf8' });
}

function main() {
    if (isEnabled(process.env.CI)) {
        return;
    }
    const inGit = git('rev-parse', '--is-inside-work-tree');
    if (inGit.status !== 0 || inGit.stdout.trim() !== 'true') {
        console.log('install-hooks: not a git checkout, hooks skipped.');
        return;
    }
    const dirs = git(
        'rev-parse',
        '--path-format=absolute',
        '--git-dir',
        '--git-common-dir',
    );
    const [gitDir, commonDir] = dirs.stdout.trim().split('\n');
    const isLinkedWorktree = gitDir !== commonDir;
    const lefthookRoot = isLinkedWorktree
        ? path.dirname(commonDir)
        : import.meta.dirname;
    const require = createRequire(path.join(lefthookRoot, 'package.json'));
    let manifestPath;
    try {
        manifestPath = require.resolve('lefthook/package.json');
    } catch {
        console.log(
            `install-hooks: no lefthook in ${lefthookRoot}, hooks skipped.`,
        );
        return;
    }
    if (isLinkedWorktree) {
        console.log('install-hooks: hooks point at the main checkout.');
    }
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
