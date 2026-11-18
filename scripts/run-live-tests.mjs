// `pnpm test:live [jest args]`: runs the *.live.ts suite against the dev API.
import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import path from 'node:path';

const require = createRequire(import.meta.url);
const forced = {
    GM_LIVE: '1',
    EXPO_PUBLIC_API_URL: 'https://dev.api.greyball.com/api/v1',
    EXPO_PUBLIC_WEB_ORIGIN: 'https://www.dev.greyball.com',
    EXPO_PUBLIC_APP_VARIANT: 'development',
};

const args = process.argv.slice(2);
const requireAuth = args.includes('--require-auth');
const jestArgs = args.filter(arg => arg !== '--require-auth');

if (
    !process.env.GREYBALL_LANDING_DEV_EMAIL ||
    !process.env.GREYBALL_LANDING_DEV_PASSWORD
) {
    if (requireAuth) {
        console.error(
            'GREYBALL_LANDING_DEV_EMAIL and GREYBALL_LANDING_DEV_PASSWORD are required.',
        );
        process.exit(2);
    }
    console.log('signed-in live tests will be skipped');
}
console.log(`API: ${forced.EXPO_PUBLIC_API_URL}`);

const jestPackagePath = require.resolve('jest/package.json');
const jestBin = path.resolve(
    path.dirname(jestPackagePath),
    require(jestPackagePath).bin,
);
const slot = path.resolve(import.meta.dirname, 'with-slot.mjs');

const result = spawnSync(
    process.execPath,
    [
        slot,
        'checks',
        '3',
        '--',
        process.execPath,
        jestBin,
        '--runInBand',
        '--testEnvironment',
        path.resolve(import.meta.dirname, 'live-environment.cjs'),
        '--testMatch',
        '**/src/tests/**/*.live.ts',
        '--testTimeout=30000',
        ...jestArgs,
    ],
    { env: { ...process.env, ...forced }, stdio: 'inherit' },
);
process.exit(result.status ?? 1);
