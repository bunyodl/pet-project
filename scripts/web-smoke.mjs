// `pnpm smoke`: checks the app the owner runs (Expo Go on a phone, the web
// page on localhost:8081) before a merge.
// 1. Every dependency with native code is one Expo Go ships.
// 2. A web export renders every route on the server (a render error fails it).
// 3. Each exported route, opened in headless Chrome, throws nothing and logs
//    no console error.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';

import { findChrome, launchChrome } from './lib/preview/chrome.mjs';
import { previewExportEnv } from './lib/preview/export-env.mjs';
import { startStaticServer } from './lib/preview/static-server.mjs';

const require = createRequire(import.meta.url);
const root = path.resolve(import.meta.dirname, '..');
const OUT = path.join(root, 'dist-smoke');
const problems = [];
// Native packages the app loads only outside Expo Go (see
// src/shared/lib/storage/storage.ts: Expo Go falls back to AsyncStorage).
const OUTSIDE_EXPO_GO = new Set([
    'react-native-mmkv',
    'react-native-nitro-modules',
]);

// 1. Native dependencies.
const bundled = require('expo/bundledNativeModules.json');
const { dependencies } = require(path.join(root, 'package.json'));
for (const name of Object.keys(dependencies)) {
    if (name === 'expo') continue;
    let dir;
    try {
        dir = path.dirname(require.resolve(`${name}/package.json`));
    } catch {
        continue;
    }
    const native = ['ios', 'android', 'expo-module.config.json'].some(entry =>
        fs.existsSync(path.join(dir, entry)),
    );
    if (native && !bundled[name] && !OUTSIDE_EXPO_GO.has(name)) {
        problems.push(`${name}: native code Expo Go does not ship`);
    }
}
console.log(`native modules: ${problems.length ? 'FAILED' : 'ok'}`);

// 2. Web export (server render of every route).
fs.rmSync(OUT, { recursive: true, force: true });
const exported = spawnSync(
    process.execPath,
    [
        path.join(root, 'scripts/with-slot.mjs'),
        'bundle',
        '1',
        '--',
        'npx',
        'expo',
        'export',
        '--platform',
        'web',
        '--output-dir',
        'dist-smoke',
    ],
    {
        cwd: root,
        env: { ...process.env, ...previewExportEnv(process.env) },
        encoding: 'utf8',
    },
);
if (exported.status !== 0) {
    const log = `${exported.stdout}\n${exported.stderr}`;
    const errorLines = log
        .split('\n')
        .filter(line => /error|exception|overflow/i.test(line))
        .slice(0, 10);
    problems.push(`web export failed:\n  ${errorLines.join('\n  ')}`);
    console.log('web export: FAILED');
    finish();
}
console.log('web export: ok');

// 3. Every route in Chrome.
const routes = fs
    .readdirSync(OUT, { recursive: true })
    .map(file => String(file).replaceAll('\\', '/'))
    .filter(file => file.endsWith('.html'))
    .filter(file => !/[([+_]/.test(file))
    .map(file => `/${file.replace(/(index)?\.html$/, '')}`.replace(/\/$/, ''))
    .map(route => route || '/');
fs.writeFileSync(path.join(OUT, 'routes.json'), JSON.stringify(routes));

const server = await startStaticServer(OUT);
const chrome = await launchChrome(findChrome());
try {
    for (const route of routes) {
        const errors = await openRoute(
            chrome.webSocketUrl,
            server.origin + route,
        );
        for (const error of errors) problems.push(`${route}: ${error}`);
    }
} finally {
    await chrome.close();
    await server.close();
}
console.log(
    `routes in Chrome (${routes.length}): ${problems.length ? 'FAILED' : 'ok'}`,
);
finish();

/** Opens one URL and returns the uncaught errors and console errors. */
async function openRoute(webSocketUrl, url) {
    const socket = new WebSocket(webSocketUrl);
    await new Promise((resolve, reject) => {
        socket.addEventListener('open', resolve, { once: true });
        socket.addEventListener('error', reject, { once: true });
    });
    const errors = [];
    const pending = new Map();
    let nextId = 1;
    let loaded;
    const loadedPromise = new Promise(resolve => {
        loaded = resolve;
    });
    socket.addEventListener('message', ({ data }) => {
        const message = JSON.parse(String(data));
        if (message.id) {
            pending.get(message.id)?.(message.result);
            return;
        }
        if (message.method === 'Page.loadEventFired') loaded();
        if (message.method === 'Runtime.exceptionThrown') {
            const details = message.params.exceptionDetails;
            errors.push(
                (details.exception?.description ?? details.text).split('\n')[0],
            );
        }
        if (
            message.method === 'Runtime.consoleAPICalled' &&
            message.params.type === 'error'
        ) {
            errors.push(
                message.params.args
                    .map(arg => arg.value ?? arg.description ?? '')
                    .join(' ')
                    .split('\n')[0],
            );
        }
    });
    const send = (method, params = {}) =>
        new Promise(resolve => {
            const id = nextId++;
            pending.set(id, resolve);
            socket.send(JSON.stringify({ id, method, params }));
        });
    await send('Page.enable');
    await send('Runtime.enable');
    await send('Emulation.setDeviceMetricsOverride', {
        width: 390,
        height: 844,
        deviceScaleFactor: 1,
        mobile: true,
    });
    await send('Page.navigate', { url });
    await Promise.race([
        loadedPromise,
        new Promise(resolve => setTimeout(resolve, 15_000)),
    ]);
    // Effects and first queries run after load.
    await new Promise(resolve => setTimeout(resolve, 2000));
    await send('Page.navigate', { url: 'about:blank' });
    socket.close();
    return errors;
}

function finish() {
    if (problems.length) {
        console.error(`\nsmoke FAILED:\n- ${problems.join('\n- ')}`);
        process.exit(1);
    }
    console.log('smoke: ok');
    process.exit(0);
}
