// Accessibility audit of the exported web preview (dist/): every non-dev route, signed out and signed in.
// Run by hand after `pnpm preview:export`: node scripts/a11y/audit-preview.mjs <out.md> [--settle <ms>]
import fs from 'node:fs';
import path from 'node:path';

import { connectCdp } from '../lib/preview/cdp.mjs';
import { findChrome, launchChrome } from '../lib/preview/chrome.mjs';
import { startStaticServer } from '../lib/preview/static-server.mjs';

const root = path.resolve(import.meta.dirname, '../..');
const WIDTH = 390;
const HEIGHT = 844;
const TARGET_PX = 44;
const NAVIGATION_LIMIT_MS = 15000;
const SIGN_IN = '/dev/preview-session?to=';
const PRESSABLE_ROLES = new Set([
    'button',
    'link',
    'checkbox',
    'switch',
    'tab',
    'menuitem',
    'menuitemcheckbox',
    'menuitemradio',
    'radio',
    'option',
]);
const INPUT_ROLES = new Set(['textbox', 'searchbox', 'combobox', 'spinbutton']);
const IMAGE_ROLES = new Set(['image', 'img']);
const LANDMARK_ROLES = new Set([
    'banner',
    'main',
    'navigation',
    'contentinfo',
    'complementary',
    'search',
    'form',
    'region',
]);
// Lists the tab bar's links and which of them carry aria-current="page".
const TAB_BAR_SCRIPT = `(labels) => {
    const links = [...document.querySelectorAll('[role="link"], a')].filter(e =>
        labels.includes((e.getAttribute('aria-label') ?? '').trim()),
    );
    return {
        found: links.length,
        current: links.filter(e => e.getAttribute('aria-current') === 'page').length,
    };
}`;

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

function parseArgs(argv) {
    const result = { out: '', settle: 1500 };
    for (let i = 0; i < argv.length; i++) {
        if (argv[i] === '--settle') {
            result.settle = Number(argv[++i]);
        } else {
            result.out = argv[i];
        }
    }
    if (!result.out || !Number.isFinite(result.settle)) {
        throw new Error(
            'Usage: node scripts/a11y/audit-preview.mjs <out.md> [--settle <ms>]',
        );
    }
    return result;
}

function listRoutes() {
    return [
        ...new Set(
            fs
                .readdirSync(path.join(root, 'app'), { recursive: true })
                .map(file => String(file).replaceAll('\\', '/'))
                .filter(
                    file => /\.[jt]sx?$/.test(file) && !file.startsWith('dev/'),
                )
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
    ].sort();
}

function tabLabels() {
    const source = fs.readFileSync(
        path.join(root, 'src/widgets/tab-bar/config/tabs.ts'),
        'utf8',
    );
    return [...source.matchAll(/label:\s*'([^']+)'/g)].map(match => match[1]);
}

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

async function open(cdp, url, settle) {
    const { loaderId } = await cdp.send('Page.navigate', { url });
    const idle = (async () => {
        let lifecycle;
        do {
            lifecycle = await cdp.waitFor('Page.lifecycleEvent');
        } while (
            lifecycle.name !== 'networkIdle' ||
            lifecycle.loaderId !== loaderId
        );
    })();
    await Promise.race([idle, sleep(NAVIGATION_LIMIT_MS)]);
    await evaluate(cdp, 'document.fonts.ready.then(() => true)');
    await sleep(settle);
}

const value = field => field?.value ?? '';
const property = (node, name) =>
    node.properties?.find(p => p.name === name)?.value?.value;

async function boxOf(cdp, node) {
    if (node.backendDOMNodeId === undefined) return null;
    try {
        const { model } = await cdp.send('DOM.getBoxModel', {
            backendNodeId: node.backendDOMNodeId,
        });
        return model.width > 0 && model.height > 0 ? model : null;
    } catch {
        return null;
    }
}

async function auditPage(cdp, labels) {
    const { nodes } = await cdp.send('Accessibility.getFullAXTree');
    const findings = [];
    let lastLevel = 0;
    const landmarks = new Map();
    for (const node of nodes) {
        if (node.ignored) continue;
        const role = value(node.role);
        const name = value(node.name).trim();
        const where = name
            ? `"${name.slice(0, 60)}"`
            : `(${role} #${node.backendDOMNodeId ?? '?'})`;
        if (PRESSABLE_ROLES.has(role)) {
            if (!name) findings.push(['no name', role, where]);
            const box = await boxOf(cdp, node);
            if (box && (box.width < TARGET_PX || box.height < TARGET_PX)) {
                findings.push([
                    'target under 44',
                    role,
                    `${where} ${box.width}x${box.height}`,
                ]);
            }
        }
        if (IMAGE_ROLES.has(role) && !name)
            findings.push(['image without label', role, where]);
        if (INPUT_ROLES.has(role) && !name)
            findings.push(['input without label', role, where]);
        if (role === 'heading') {
            const level = Number(property(node, 'level') ?? 2);
            if (lastLevel > 0 && level > lastLevel + 1) {
                findings.push([
                    'heading skips a level',
                    `h${lastLevel} -> h${level}`,
                    where,
                ]);
            }
            lastLevel = level;
        }
        if (LANDMARK_ROLES.has(role)) {
            const key = `${role} ${name}`;
            landmarks.set(key, (landmarks.get(key) ?? 0) + 1);
        }
    }
    for (const [key, count] of landmarks) {
        if (count > 1)
            findings.push(['duplicate landmark', key, `${count} times`]);
    }
    const tabs = await evaluate(
        cdp,
        `(${TAB_BAR_SCRIPT})(${JSON.stringify(labels)})`,
    );
    if (tabs.found > 0 && tabs.current !== 1) {
        findings.push([
            'tab bar aria-current',
            'link',
            `${tabs.current} of ${tabs.found} tabs marked current`,
        ]);
    }
    return findings;
}

function table(route, mode, finalPath, findings) {
    const head = `### ${route} (${mode})${finalPath === route ? '' : ` -> ${finalPath}`}\n`;
    if (findings.length === 0) return `${head}\nNo findings.\n`;
    const rows = findings.map(
        ([what, role, where]) =>
            `| ${what} | ${role} | ${where.replaceAll('|', '/')} |`,
    );
    return `${head}\n| Finding | Role | Element |\n|---|---|---|\n${rows.join('\n')}\n`;
}

let server;
let chrome;
let cdp;

async function main() {
    const options = parseArgs(process.argv.slice(2));
    const distDir = path.join(root, 'dist');
    if (!fs.existsSync(distDir)) {
        throw new Error('Run "pnpm preview:export" first');
    }
    server = await startStaticServer(distDir);
    chrome = await launchChrome(findChrome());
    cdp = await connectCdp(chrome.webSocketUrl);
    await cdp.send('Page.enable');
    await cdp.send('Page.setLifecycleEventsEnabled', { enabled: true });
    await cdp.send('DOM.enable');
    await cdp.send('Accessibility.enable');
    await cdp.send('Emulation.setDeviceMetricsOverride', {
        width: WIDTH,
        height: HEIGHT,
        deviceScaleFactor: 1,
        mobile: true,
    });
    await cdp.send('Emulation.setTouchEmulationEnabled', { enabled: true });
    const labels = tabLabels();
    const sections = [];
    let total = 0;
    for (const mode of ['signed out', 'signed in']) {
        for (const route of listRoutes()) {
            const url =
                server.origin +
                (mode === 'signed in'
                    ? SIGN_IN + encodeURIComponent(route)
                    : route);
            await open(cdp, url, options.settle);
            const finalPath = await evaluate(cdp, 'location.pathname');
            const findings = await auditPage(cdp, labels);
            total += findings.length;
            sections.push(table(route, mode, finalPath, findings));
            console.log(`${mode} ${route}: ${findings.length}`);
        }
    }
    const report = `# Accessibility audit of the web preview\n\n${WIDTH}x${HEIGHT}, ${total} findings. The web preview ignores \`hitSlop\`: a target under 44 with a hitSlop in code passes on the phone.\n\n${sections.join('\n')}`;
    fs.mkdirSync(path.dirname(path.resolve(options.out)), { recursive: true });
    fs.writeFileSync(options.out, report);
    console.log(`${options.out}: ${total} findings`);
}

let code = 0;
try {
    await main();
} catch (error) {
    console.error(error.message);
    code = 1;
}
cdp?.close();
await chrome?.close();
await server?.close();
process.exit(code);
