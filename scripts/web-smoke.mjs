// `pnpm smoke`: checks the app the owner runs (Expo Go on a phone, the web
// page on localhost:8081) before a merge.
// 1. Every dependency with native code is one Expo Go ships.
// 2. The web export (single page: one index.html) builds.
// 3. Each route under app/, opened in headless Chrome, throws nothing and
//    logs no console error.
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
const PAGES = 4;
// Native packages the app loads only outside Expo Go (see
// src/shared/lib/offline/storage.ts: Expo Go falls back to AsyncStorage).
const OUTSIDE_EXPO_GO = new Set(['react-native-mmkv', 'react-native-nitro-modules']);

// 1. Native dependencies.
const bundled = require('expo/bundledNativeModules.json');
const { dependencies } = require(path.join(root, 'package.json'));
for (const name of Object.keys(dependencies)) {
    if (name === 'expo') {
        continue;
    }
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

// 2. Web export.
fs.rmSync(OUT, { recursive: true, force: true });
const exported = spawnSync(
    process.execPath,
    [
        path.join(root, 'scripts/with-slot.mjs'),
        'bundle',
        '1',
        '--',
        'node',
        'node_modules/expo/bin/cli',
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
// Node sometimes crashes on exit after a complete export (Windows
// 0xC0000005), so the output decides, not the exit code.
const log = `${exported.stdout}\n${exported.stderr}`;
if (!log.includes('Exported:') || !fs.existsSync(path.join(OUT, 'index.html'))) {
    const tail = log.trimEnd().split('\n').slice(-15);
    problems.push(`web export failed (exit ${exported.status}):\n  ${tail.join('\n  ')}`);
    console.log('web export: FAILED');
    finish();
}
console.log('web export: ok');

// 3. Every route in Chrome. Routes come from the files under app/ (expo-router
// lists routes only inside a Metro bundle): layouts and `+` files skipped,
// groups `(x)` stripped, dynamic `[x]` routes skipped (no id to open).
const routes = [
    ...new Set(
        fs
            .readdirSync(path.join(root, 'app'), { recursive: true })
            .map(file => String(file).replaceAll('\\', '/'))
            .filter(file => /\.[jt]sx?$/.test(file))
            .filter(file => !/(^|\/)[_+]|\[/.test(file))
            .map(file =>
                file
                    .replace(/\.[jt]sx?$/, '')
                    .split('/')
                    .filter(segment => !/^\(.*\)$/.test(segment))
                    .join('/')
                    .replace(/(^|\/)index$/, ''),
            )
            .map(route => `/${route}`),
    ),
];
fs.writeFileSync(path.join(OUT, 'routes.json'), JSON.stringify(routes));

const server = await startStaticServer(OUT);
const chrome = await launchChrome(findChrome());
try {
    // PAGES tabs of one Chrome take routes from a shared queue.
    const queue = [...routes];
    const tabs = [chrome.webSocketUrl];
    const port = new URL(chrome.webSocketUrl).port;
    while (tabs.length < Math.min(PAGES, routes.length)) {
        const tab = await (
            await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, {
                method: 'PUT',
            })
        ).json();
        tabs.push(tab.webSocketDebuggerUrl);
    }
    await Promise.all(
        tabs.map(async webSocketUrl => {
            for (let route = queue.shift(); route; route = queue.shift()) {
                const errors = await openRoute(webSocketUrl, server.origin + route);
                for (const error of errors) {
                    problems.push(`${route}: ${error}`);
                }
            }
        }),
    );
} finally {
    await chrome.close();
    await server.close();
}
console.log(`routes in Chrome (${routes.length}): ${problems.length ? 'FAILED' : 'ok'}`);
finish();

function openSocket(webSocketUrl) {
    const socket = new WebSocket(webSocketUrl);
    return new Promise((resolve, reject) => {
        socket.addEventListener('open', () => resolve(socket), { once: true });
        socket.addEventListener('error', reject, { once: true });
    });
}

function messageError(message) {
    if (message.method === 'Runtime.exceptionThrown') {
        const details = message.params.exceptionDetails;
        return (details.exception?.description ?? details.text).split('\n')[0];
    }
    if (message.method === 'Runtime.consoleAPICalled' && message.params.type === 'error') {
        return message.params.args
            .map(arg => arg.value ?? arg.description ?? '')
            .join(' ')
            .split('\n')[0];
    }
    return null;
}

function listen(socket) {
    const errors = [];
    const pending = new Map();
    let nextId = 1;
    // Loader ids of navigations whose network went idle.
    const idle = new Set();
    let onIdle = () => {};
    socket.addEventListener('message', ({ data }) => {
        const message = JSON.parse(String(data));
        if (message.id) {
            pending.get(message.id)?.(message.result);
            return;
        }
        if (message.method === 'Page.lifecycleEvent' && message.params.name === 'networkIdle') {
            idle.add(message.params.loaderId);
            onIdle();
        }
        const error = messageError(message);
        if (error !== null) {
            errors.push(error);
        }
    });
    const send = (method, params = {}) =>
        new Promise(resolve => {
            const id = nextId++;
            pending.set(id, resolve);
            socket.send(JSON.stringify({ id, method, params }));
        });
    const waitIdle = loaderId =>
        new Promise(resolve => {
            onIdle = () => idle.has(loaderId) && resolve();
            onIdle();
        });
    return { errors, send, waitIdle };
}

/** Opens one URL and returns the uncaught errors and console errors. */
async function openRoute(webSocketUrl, url) {
    const socket = await openSocket(webSocketUrl);
    const { errors, send, waitIdle } = listen(socket);
    await send('Page.enable');
    await send('Page.setLifecycleEventsEnabled', { enabled: true });
    await send('Runtime.enable');
    await send('Emulation.setDeviceMetricsOverride', {
        width: 390,
        height: 844,
        deviceScaleFactor: 1,
        mobile: true,
    });
    const { loaderId } = await send('Page.navigate', { url });
    // Single-page export: the route's code chunk loads after the page load.
    await Promise.race([waitIdle(loaderId), new Promise(resolve => setTimeout(resolve, 15_000))]);
    // Effects run after the last request.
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
