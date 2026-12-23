// Accessibility audit of the exported web preview (dist/): every non-dev route, signed out and signed in.
// Run by hand after `pnpm preview:export`: node scripts/a11y/audit-preview.mjs <out.md>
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
function tabBarState(labels) {
    const links = [...document.querySelectorAll('[role="link"], a')].filter(element =>
        labels.includes((element.getAttribute('aria-label') ?? '').trim()),
    );
    return {
        found: links.length,
        current: links.filter(element => element.getAttribute('aria-current') === 'page').length,
    };
}

const timeout = ms => new Promise(resolve => setTimeout(resolve, ms));

function parseArgs(argv) {
    const [out] = argv;
    if (argv.length !== 1 || !out) {
        throw new Error('Usage: node scripts/a11y/audit-preview.mjs <out.md>');
    }
    return { out };
}

function listRoutes() {
    return [
        ...new Set(
            fs
                .readdirSync(path.join(root, 'app'), { recursive: true })
                .map(file => String(file).replaceAll('\\', '/'))
                .filter(file => /\.[jt]sx?$/.test(file) && !file.startsWith('dev/'))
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
    const source = fs.readFileSync(path.join(root, 'src/widgets/tab-bar/config/tabs.ts'), 'utf8');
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

async function open(cdp, url) {
    const { loaderId } = await cdp.send('Page.navigate', { url });
    let done = false;
    const idle = (async () => {
        let lifecycle;
        do {
            lifecycle = await cdp.waitFor('Page.lifecycleEvent');
        } while (!done && (lifecycle.name !== 'networkIdle' || lifecycle.loaderId !== loaderId));
    })();
    await Promise.race([idle, timeout(NAVIGATION_LIMIT_MS)]);
    done = true;
    await evaluate(cdp, 'document.fonts.ready.then(() => true)');
}

const value = field => field?.value ?? '';
const property = (node, name) => node.properties?.find(p => p.name === name)?.value?.value;

async function boxOf(cdp, node) {
    if (node.backendDOMNodeId === undefined) {
        return null;
    }
    try {
        const { model } = await cdp.send('DOM.getBoxModel', {
            backendNodeId: node.backendDOMNodeId,
        });
        return model.width > 0 && model.height > 0 ? model : null;
    } catch {
        return null;
    }
}

function describe(node) {
    const role = value(node.role);
    const name = value(node.name).trim();
    const where = name ? `"${name.slice(0, 60)}"` : `(${role} #${node.backendDOMNodeId ?? '?'})`;
    return { role, name, where };
}

async function pressableFindings(cdp, node, { role, name, where }) {
    const findings = [];
    if (!name) {
        findings.push(['no name', role, where]);
    }
    const box = await boxOf(cdp, node);
    if (box && (box.width < TARGET_PX || box.height < TARGET_PX)) {
        findings.push(['target under 44', role, `${where} ${box.width}x${box.height}`]);
    }
    return findings;
}

function labelFindings({ role, name, where }) {
    if (name) {
        return [];
    }
    if (IMAGE_ROLES.has(role)) {
        return [['image without label', role, where]];
    }
    if (INPUT_ROLES.has(role)) {
        return [['input without label', role, where]];
    }
    return [];
}

function duplicateLandmarks(landmarks) {
    return [...landmarks]
        .filter(([, count]) => count > 1)
        .map(([key, count]) => ['duplicate landmark', key, `${count} times`]);
}

async function tabBarFindings(cdp, labels) {
    const tabs = await evaluate(cdp, `(${tabBarState})(${JSON.stringify(labels)})`);
    if (tabs.found > 0 && tabs.current !== 1) {
        return [
            [
                'tab bar aria-current',
                'link',
                `${tabs.current} of ${tabs.found} tabs marked current`,
            ],
        ];
    }
    return [];
}

async function auditPage(cdp, labels) {
    const { nodes } = await cdp.send('Accessibility.getFullAXTree');
    const findings = [];
    let lastLevel = 0;
    const landmarks = new Map();
    for (const node of nodes.filter(item => !item.ignored)) {
        const info = describe(node);
        if (PRESSABLE_ROLES.has(info.role)) {
            findings.push(...(await pressableFindings(cdp, node, info)));
        }
        findings.push(...labelFindings(info));
        if (info.role === 'heading') {
            const level = Number(property(node, 'level') ?? 2);
            if (lastLevel > 0 && level > lastLevel + 1) {
                findings.push(['heading skips a level', `h${lastLevel} -> h${level}`, info.where]);
            }
            lastLevel = level;
        }
        if (LANDMARK_ROLES.has(info.role)) {
            const key = `${info.role} ${info.name}`;
            landmarks.set(key, (landmarks.get(key) ?? 0) + 1);
        }
    }
    findings.push(...duplicateLandmarks(landmarks), ...(await tabBarFindings(cdp, labels)));
    return findings;
}

function table({ route, mode, finalPath }, findings) {
    const head = `### ${route} (${mode})${finalPath === route ? '' : ` -> ${finalPath}`}\n`;
    if (findings.length === 0) {
        return `${head}\nNo findings.\n`;
    }
    const rows = findings.map(
        ([what, role, where]) => `| ${what} | ${role} | ${where.replaceAll('|', '/')} |`,
    );
    return `${head}\n| Finding | Role | Element |\n|---|---|---|\n${rows.join('\n')}\n`;
}

async function preparePage(cdp) {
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
}

async function auditRoutes(cdp, origin) {
    const labels = tabLabels();
    const sections = [];
    let total = 0;
    for (const mode of ['signed out', 'signed in']) {
        for (const route of listRoutes()) {
            const url =
                origin + (mode === 'signed in' ? SIGN_IN + encodeURIComponent(route) : route);
            await open(cdp, url);
            const finalPath = await evaluate(cdp, 'location.pathname');
            const findings = await auditPage(cdp, labels);
            total += findings.length;
            sections.push(table({ route, mode, finalPath }, findings));
            console.log(`${mode} ${route}: ${findings.length}`);
        }
    }
    return { sections, total };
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
    await preparePage(cdp);
    const { sections, total } = await auditRoutes(cdp, server.origin);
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
