// Runs Jest once per time zone, so date code that only works in one zone
// fails. `pnpm test:timezone` wraps this in a shared `checks` slot.
const { spawnSync } = require('node:child_process');
const path = require('node:path');

const timezones = [
    'UTC',
    'America/Los_Angeles',
    'America/New_York',
    'Europe/Rome',
];
const jestArgs = process.argv.slice(2).filter(arg => arg !== '--');
const hasWorkerLimit = jestArgs.some(
    arg => arg.startsWith('--maxWorkers') || arg === '-w',
);
if (!hasWorkerLimit) {
    jestArgs.push('--maxWorkers=2');
}
const jestPackagePath = require.resolve('jest/package.json');
const jestPackage = require(jestPackagePath);
const jestBin = path.resolve(path.dirname(jestPackagePath), jestPackage.bin);

let hasFailure = false;

for (const timezone of timezones) {
    console.log(`\nRunning Jest with TZ=${timezone}`);

    const result = spawnSync(process.execPath, [jestBin, ...jestArgs], {
        env: { ...process.env, TZ: timezone },
        stdio: 'inherit',
    });

    if (result.error) {
        console.error(`Failed to run Jest with TZ=${timezone}:`, result.error);
        hasFailure = true;
        continue;
    }

    if (result.status !== 0) {
        hasFailure = true;
    }
}

process.exit(hasFailure ? 1 : 0);
