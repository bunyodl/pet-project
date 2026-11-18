import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

function candidates(env, platform) {
    if (env.CHROME_PATH) {
        return [env.CHROME_PATH];
    }
    if (platform === 'win32') {
        const programFiles = env.ProgramFiles ?? 'C:\\Program Files';
        const programFilesX86 =
            env['ProgramFiles(x86)'] ?? 'C:\\Program Files (x86)';
        const localAppData = env.LocalAppData ?? '';
        return [
            path.join(programFiles, 'Google\\Chrome\\Application\\chrome.exe'),
            path.join(
                programFilesX86,
                'Google\\Chrome\\Application\\chrome.exe',
            ),
            path.join(localAppData, 'Google\\Chrome\\Application\\chrome.exe'),
            path.join(
                programFilesX86,
                'Microsoft\\Edge\\Application\\msedge.exe',
            ),
            path.join(programFiles, 'Microsoft\\Edge\\Application\\msedge.exe'),
        ];
    }
    if (platform === 'darwin') {
        return ['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'];
    }
    const names = ['google-chrome', 'chromium', 'chromium-browser'];
    return (env.PATH ?? '')
        .split(path.delimiter)
        .filter(Boolean)
        .flatMap(dir => names.map(name => path.join(dir, name)));
}

/**
 * Path of an installed Chrome (or Edge); throws listing every place tried.
 * @param {{ env?: Record<string, string | undefined>, platform?: string }} [options]
 */
export function findChrome({
    env = process.env,
    platform = process.platform,
} = {}) {
    const tried = candidates(env, platform);
    const found = tried.find(file => fs.existsSync(file));
    if (found) {
        return found;
    }
    const places = env.CHROME_PATH
        ? tried
        : platform === 'linux'
          ? ['CHROME_PATH', 'google-chrome, chromium, chromium-browser on PATH']
          : ['CHROME_PATH', ...tried];
    throw new Error(
        `Chrome not found. Tried: ${places.join('; ')}. Set CHROME_PATH to a Chrome or Edge executable.`,
    );
}

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

async function waitFor(read, what, child) {
    for (let waited = 0; waited < 20000; waited += 50) {
        if (child.exitCode !== null) {
            throw new Error(`Chrome exited early (code ${child.exitCode})`);
        }
        const value = await read();
        if (value) {
            return value;
        }
        await sleep(50);
    }
    throw new Error(`Chrome did not give ${what} in time`);
}

/**
 * Starts headless Chrome with a remote debugging port and a fresh profile.
 * @returns {Promise<{ webSocketUrl: string, close(): Promise<void> }>}
 */
export async function launchChrome(chromePath) {
    const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'gm-preview-'));
    const child = spawn(
        chromePath,
        [
            '--headless=new',
            '--remote-debugging-port=0',
            `--user-data-dir=${profile}`,
            '--hide-scrollbars',
            '--no-first-run',
            '--no-default-browser-check',
            'about:blank',
        ],
        { stdio: 'ignore' },
    );
    const close = async () => {
        if (child.exitCode === null) {
            if (process.platform === 'win32') {
                spawnSync('taskkill', ['/pid', String(child.pid), '/T', '/F']);
            } else {
                child.kill('SIGKILL');
            }
            await new Promise(resolve => {
                if (child.exitCode !== null) {
                    resolve();
                } else {
                    child.once('exit', resolve);
                }
            });
        }
        try {
            fs.rmSync(profile, {
                recursive: true,
                force: true,
                maxRetries: 10,
            });
        } catch {
            // A Windows file lock (EPERM) leaves a temp folder behind; the
            // run itself has finished, so it must not fail.
        }
    };
    try {
        const port = await waitFor(
            () => {
                try {
                    return fs
                        .readFileSync(
                            path.join(profile, 'DevToolsActivePort'),
                            'utf8',
                        )
                        .split('\n')[0];
                } catch {
                    return '';
                }
            },
            'a debugging port',
            child,
        );
        const webSocketUrl = await waitFor(
            async () => {
                try {
                    const targets = await (
                        await fetch(`http://127.0.0.1:${port}/json/list`)
                    ).json();
                    return targets.find(target => target.type === 'page')
                        ?.webSocketDebuggerUrl;
                } catch {
                    return '';
                }
            },
            'a page',
            child,
        );
        return { webSocketUrl, close };
    } catch (error) {
        await close();
        throw error;
    }
}
