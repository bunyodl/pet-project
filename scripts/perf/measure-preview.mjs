// Long tasks and frames of the exported web preview at 390x844, 4x CPU throttle: load, scroll, tab switch per route.
// Run by hand after an export: node scripts/perf/measure-preview.mjs [export dir, default dist]
import fs from 'node:fs';
import path from 'node:path';

import { connectCdp } from '../lib/preview/cdp.mjs';
import { findChrome, launchChrome } from '../lib/preview/chrome.mjs';
import { startStaticServer } from '../lib/preview/static-server.mjs';

const WIDTH = 390;
const HEIGHT = 844;
const CPU_THROTTLE = 4;
const LONG_TASK_MS = 50;
const JANK_FRAME_MS = 1000 / 30;
const IDLE_TIMEOUT_MS = 10000;
const LIMIT_MS = 300000;
const SCROLL_PX = 1600;
const SCROLL_SPEED = 1600;
const SIGN_IN = '/dev/preview-session?to=';
const USER_AGENT =
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
const ROUTES = [
    { name: 'Home', path: '/' },
    { name: 'Events hub', path: '/events-hub' },
    { name: 'Event', path: null },
    { name: 'Explore fighters', path: '/explore/fighters' },
    { name: 'Leaderboard', path: '/leaderboard' },
    {
        name: 'Achievements',
        path: `${SIGN_IN}${encodeURIComponent('/me/achievements')}`,
    },
];
const PAGE_PROBE = `(() => {
    const perf = { longTasks: [], frames: [], since: 0 };
    window.__perf = perf;
    new PerformanceObserver(list => {
        for (const e of list.getEntries()) perf.longTasks.push({ start: e.startTime, duration: e.duration });
    }).observe({ type: 'longtask', buffered: true });
    let last = performance.now();
    const tick = now => {
        perf.frames.push({ at: now, gap: now - last });
        last = now;
        requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
})()`;
const IDLE = `new Promise(done => requestIdleCallback(() => done(true), { timeout: ${IDLE_TIMEOUT_MS} }))`;
const FIRST_EVENT_LINK = `[...document.querySelectorAll('a[href^="/events/"]')].map(a => a.getAttribute('href'))[0] ?? null`;
const MAIN_SCROLLER = `(() => {
    const room = e => e.scrollHeight - e.clientHeight;
    const scroller = [...document.querySelectorAll('*')]
        .filter(e => ['auto', 'scroll'].includes(getComputedStyle(e).overflowY))
        .filter(e => {
            const box = e.getBoundingClientRect();
            const hit = document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2);
            return box.width > 0 && hit !== null && e.contains(hit);
        })
        .sort((a, b) => room(b) - room(a))[0];
    if (!scroller) return null;
    scroller.dataset.perfScroller = '1';
    const box = scroller.getBoundingClientRect();
    return { x: box.x + box.width / 2, y: box.y + box.height / 2 };
})()`;
const SCROLLED =
    "document.querySelector('[data-perf-scroller]')?.scrollTop ?? 0";
const TAB_POINTS = `[...document.querySelectorAll('[role="tab"]')].slice(0, 2).map(tab => {
    const box = tab.getBoundingClientRect();
    return { x: box.x + box.width / 2, y: box.y + box.height / 2 };
})`;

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

async function tap(cdp, point) {
    const touch = { x: point.x, y: point.y, button: 'left', clickCount: 1 };
    await cdp.send('Input.dispatchMouseEvent', {
        ...touch,
        type: 'mousePressed',
    });
    await cdp.send('Input.dispatchMouseEvent', {
        ...touch,
        type: 'mouseReleased',
    });
}

async function phase(cdp, act, fresh = false) {
    const since = fresh ? 0 : await evaluate(cdp, 'performance.now()');
    await act();
    await evaluate(cdp, IDLE);
    const until = await evaluate(cdp, 'performance.now()');
    const { longTasks, frames } = await evaluate(cdp, 'window.__perf');
    const tasks = longTasks.filter(
        task => task.start >= since && task.duration > LONG_TASK_MS,
    );
    const gaps = frames
        .filter(frame => frame.at >= since && frame.at <= until)
        .map(frame => frame.gap);
    return {
        ms: until - since,
        longTasks: tasks.length,
        longTaskMs: tasks.reduce((sum, task) => sum + task.duration, 0),
        maxTaskMs: Math.max(0, ...tasks.map(task => task.duration)),
        frames: gaps.length,
        jank: gaps.filter(gap => gap > JANK_FRAME_MS).length,
    };
}

async function open(cdp, url) {
    const { loaderId } = await cdp.send('Page.navigate', { url });
    let lifecycle;
    do {
        lifecycle = await cdp.waitFor('Page.lifecycleEvent');
    } while (
        lifecycle.name !== 'networkIdle' ||
        lifecycle.loaderId !== loaderId
    );
    await evaluate(cdp, 'document.fonts.ready.then(() => true)');
}

async function measureRoute(cdp, origin, path) {
    const load = await phase(cdp, () => open(cdp, origin + path), true);
    const scroller = (await evaluate(cdp, MAIN_SCROLLER)) ?? {
        x: WIDTH / 2,
        y: HEIGHT / 2,
    };
    const scroll = await phase(cdp, () =>
        cdp.send('Input.synthesizeScrollGesture', {
            ...scroller,
            yDistance: -SCROLL_PX,
            speed: SCROLL_SPEED,
            gestureSourceType: 'mouse',
        }),
    );
    scroll.scrolled = await evaluate(cdp, SCROLLED);
    const tabs = await evaluate(cdp, TAB_POINTS);
    const switchTabs =
        tabs.length === 2
            ? await phase(cdp, async () => {
                  await tap(cdp, tabs[1]);
                  await evaluate(cdp, IDLE);
                  await tap(cdp, tabs[0]);
              })
            : null;
    return { load, scroll, switchTabs };
}

function row(name, step, result) {
    if (!result) return `| ${name} | ${step} | no tabs | | | | |`;
    return `| ${name} | ${step} | ${result.ms.toFixed(0)} | ${result.longTasks} | ${result.longTaskMs.toFixed(0)} | ${result.maxTaskMs.toFixed(0)} | ${result.frames} / ${result.jank} |`;
}

async function main(cdp, origin) {
    await cdp.send('Page.enable');
    await cdp.send('Page.setLifecycleEventsEnabled', { enabled: true });
    await cdp.send('Page.addScriptToEvaluateOnNewDocument', {
        source: PAGE_PROBE,
    });
    await cdp.send('Emulation.setDeviceMetricsOverride', {
        width: WIDTH,
        height: HEIGHT,
        deviceScaleFactor: 3,
        mobile: true,
    });
    await cdp.send('Emulation.setTouchEmulationEnabled', { enabled: true });
    await cdp.send('Emulation.setUserAgentOverride', { userAgent: USER_AGENT });
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU_THROTTLE });
    const lines = [
        `CPU throttle ${CPU_THROTTLE}x, ${WIDTH}x${HEIGHT}; long task > ${LONG_TASK_MS} ms; jank frame > ${JANK_FRAME_MS.toFixed(1)} ms.`,
        '',
        '| Route | Step | Time ms | Long tasks | Long task ms | Longest ms | Frames / jank |',
        '|---|---|---|---|---|---|---|',
    ];
    let eventPath = null;
    for (const route of ROUTES) {
        const target = route.path ?? eventPath;
        if (!target) {
            lines.push(`| ${route.name} | not found on the hub | | | | | |`);
            continue;
        }
        const result = await measureRoute(cdp, origin, target);
        if (route.path === '/events-hub') {
            eventPath = await evaluate(cdp, FIRST_EVENT_LINK);
        }
        const name = route.path ? route.name : `${route.name} (${target})`;
        lines.push(row(name, 'load', result.load));
        lines.push(
            row(name, `scroll (${result.scroll.scrolled} px)`, result.scroll),
        );
        lines.push(row(name, 'tab switch', result.switchTabs));
    }
    await open(cdp, `${origin}/dev/perf`);
    await evaluate(cdp, IDLE);
    lines.push(
        '',
        '/dev/perf, opened cold:',
        '',
        await evaluate(cdp, 'document.body.innerText'),
    );
    console.log(lines.join('\n'));
}

const distDir = path.resolve(process.argv[2] ?? 'dist');
if (!fs.existsSync(path.join(distDir, 'index.html'))) {
    console.error(`No export in ${distDir}: run "pnpm preview:export" first`);
    process.exit(1);
}
const server = await startStaticServer(distDir);
const chrome = await launchChrome(findChrome());
const cdp = await connectCdp(chrome.webSocketUrl);
const cleanUp = async () => {
    cdp.close();
    await chrome.close();
    await server.close();
};
const timer = setTimeout(async () => {
    console.error(`Timed out after ${LIMIT_MS / 1000} seconds`);
    await cleanUp();
    process.exit(1);
}, LIMIT_MS);
let code = 0;
try {
    await main(cdp, server.origin);
} catch (error) {
    console.error(error.message);
    code = 1;
}
clearTimeout(timer);
await cleanUp();
process.exit(code);
