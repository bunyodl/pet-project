// Screenshot of one route of the exported preview (dist/), phone sized.
import fs from 'node:fs';
import path from 'node:path';

import { parseShotArgs } from './lib/preview/args.mjs';
import { connectCdp } from './lib/preview/cdp.mjs';
import { findChrome, launchChrome } from './lib/preview/chrome.mjs';
import { startStaticServer } from './lib/preview/static-server.mjs';

const WIDTH = 390;
const HEIGHT = 844;
const LIMIT_MS = 60000;
const USER_AGENT =
    'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/157.0.0.0 Mobile Safari/537.36';
const MAX_FULL_HEIGHT = 12000;
// Returns the press point of the innermost element matching the selector, or
// null when nothing matches. The point is the centre of the element's first
// line box: a link wrapped over two lines can have a blank box centre.
const FIND_SCRIPT = `(selector) => {
    let element = null;
    if (selector.startsWith('text=')) {
        const text = selector.slice(5).trim();
        const matches = [...document.querySelectorAll('body *')].filter(
            e => (e.innerText ?? '').trim() === text,
        );
        element = matches.find(e => !matches.some(o => o !== e && e.contains(o)));
    } else {
        element = document.querySelector(selector);
    }
    if (!element) return null;
    element.scrollIntoView({ block: 'center', inline: 'center' });
    const box = element.getClientRects()[0] ?? element.getBoundingClientRect();
    return { x: box.x + box.width / 2, y: box.y + box.height / 2 };
}`;
// Every route scrolls inside a fixed-height RN ScrollView, so the document
// itself never grows. Returns the viewport height that fits the tallest
// scroll container's content without scrolling.
const FULL_HEIGHT_SCRIPT = `() => {
    let extra = 0;
    for (const e of document.querySelectorAll('body *')) {
        const overflow = getComputedStyle(e).overflowY;
        if (overflow !== 'auto' && overflow !== 'scroll') continue;
        extra = Math.max(extra, e.scrollHeight - e.clientHeight);
    }
    const page = Math.max(innerHeight, document.documentElement.scrollHeight);
    return page + extra;
}`;

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

async function evaluate(cdp, expression) {
    const { result, exceptionDetails } = await cdp.send('Runtime.evaluate', {
        expression,
        returnByValue: true,
        awaitPromise: true,
    });
    if (exceptionDetails) {
        throw new Error(`Page script failed: ${exceptionDetails.text}`);
    }
    return result.value;
}

async function click(cdp, selector, settle) {
    const point = await evaluate(cdp, `(${FIND_SCRIPT})(${JSON.stringify(selector)})`);
    if (!point) {
        throw new Error(`--click selector matched nothing: ${selector}`);
    }
    await sleep(100);
    const mouse = { x: point.x, y: point.y, button: 'left', clickCount: 1 };
    await cdp.send('Input.dispatchMouseEvent', {
        ...mouse,
        type: 'mousePressed',
    });
    await cdp.send('Input.dispatchMouseEvent', {
        ...mouse,
        type: 'mouseReleased',
    });
    await sleep(settle);
}

async function openRoute(cdp, options, origin) {
    await cdp.send('Page.enable');
    await cdp.send('Page.setLifecycleEventsEnabled', { enabled: true });
    await cdp.send('Emulation.setDeviceMetricsOverride', {
        width: WIDTH,
        height: HEIGHT,
        deviceScaleFactor: options.scale,
        mobile: true,
    });
    await cdp.send('Emulation.setTouchEmulationEnabled', { enabled: true });
    await cdp.send('Emulation.setUserAgentOverride', { userAgent: USER_AGENT });
    const { loaderId } = await cdp.send('Page.navigate', {
        url: origin + options.route,
    });
    // Single-page export: the route's code chunk loads after the page load,
    // so wait for this navigation's network idle (not about:blank's).
    let lifecycle;
    do {
        lifecycle = await cdp.waitFor('Page.lifecycleEvent');
    } while (lifecycle.name !== 'networkIdle' || lifecycle.loaderId !== loaderId);
    await evaluate(cdp, 'document.fonts.ready.then(() => true)');
    await sleep(options.settle);
}

async function goOffline(cdp, settle) {
    await cdp.send('Network.enable');
    await cdp.send('Network.emulateNetworkConditions', {
        offline: true,
        latency: 0,
        downloadThroughput: -1,
        uploadThroughput: -1,
    });
    await sleep(settle);
}

async function fitFullPage(cdp, options) {
    const height = await evaluate(cdp, `(${FULL_HEIGHT_SCRIPT})()`);
    await cdp.send('Emulation.setDeviceMetricsOverride', {
        width: WIDTH,
        height: Math.min(Math.ceil(height), MAX_FULL_HEIGHT),
        deviceScaleFactor: options.scale,
        mobile: true,
    });
    await sleep(options.settle);
}

async function saveScreenshot(cdp, options) {
    const { data } = await cdp.send('Page.captureScreenshot', {
        format: 'png',
    });
    const png = Buffer.from(data, 'base64');
    fs.mkdirSync(path.dirname(path.resolve(options.out)), { recursive: true });
    fs.writeFileSync(options.out, png);
    const finalPath = await evaluate(cdp, 'location.pathname + location.search');
    console.log(
        `${options.out} ${png.readUInt32BE(16)}x${png.readUInt32BE(20)} ${options.route} -> ${finalPath}`,
    );
}

async function shoot(options, origin, cdp) {
    await openRoute(cdp, options, origin);
    if (options.offline) {
        await goOffline(cdp, options.settle);
    }
    for (const selector of options.clicks) {
        await click(cdp, selector, options.settle);
    }
    const size = await evaluate(cdp, '[innerWidth, innerHeight]');
    if (size[0] !== WIDTH || size[1] !== HEIGHT) {
        throw new Error(`Page viewport is ${size[0]}x${size[1]}, not ${WIDTH}x${HEIGHT}`);
    }
    if (options.fullPage) {
        await fitFullPage(cdp, options);
    }
    await saveScreenshot(cdp, options);
}

let server;
let chrome;
let cdp;

async function main() {
    const options = parseShotArgs(process.argv.slice(2));
    const distDir = path.resolve('dist');
    if (!fs.existsSync(distDir)) {
        throw new Error('Run "pnpm preview:export" first');
    }
    const chromePath = findChrome();
    server = await startStaticServer(distDir);
    chrome = await launchChrome(chromePath);
    cdp = await connectCdp(chrome.webSocketUrl);
    await shoot(options, server.origin, cdp);
}

async function cleanUp() {
    cdp?.close();
    await chrome?.close();
    await server?.close();
}

const timer = setTimeout(async () => {
    console.error(`Timed out after ${LIMIT_MS / 1000} seconds`);
    await cleanUp();
    process.exit(1);
}, LIMIT_MS);
let code = 0;
try {
    await main();
} catch (error) {
    console.error(error.message);
    code = 1;
}
clearTimeout(timer);
await cleanUp();
process.exit(code);
