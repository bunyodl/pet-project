// Runs the local Expo CLI for one variant: no .env files, no network, no telemetry.
import { execFile, spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { promisify } from 'node:util';

const run = promisify(execFile);
const EXPO_CLI = 'node_modules/expo/bin/cli';
const UNIWIND_TYPES = 'src/uniwind-types.d.ts';

// The build sees only the EAS profile's variables, as on an EAS build machine.
export function variantEnv(baseEnv, profileEnv) {
    const kept = Object.entries(baseEnv).filter(
        ([name]) => !name.startsWith('EXPO_PUBLIC_') && name !== 'APP_VARIANT',
    );
    return {
        ...Object.fromEntries(kept),
        ...profileEnv,
        EXPO_NO_DOTENV: '1',
        EXPO_OFFLINE: '1',
        EXPO_NO_TELEMETRY: '1',
    };
}

export async function expoConfig(root, type, env) {
    const { stdout } = await run(
        process.execPath,
        [EXPO_CLI, 'config', '--type', type, '--json'],
        { cwd: root, env, maxBuffer: 64 * 1024 * 1024 },
    );
    return JSON.parse(stdout);
}

function sizeOf(dir) {
    return fs
        .readdirSync(dir, { withFileTypes: true, recursive: true })
        .filter(entry => entry.isFile())
        .reduce(
            (sum, entry) =>
                sum + fs.statSync(path.join(entry.parentPath, entry.name)).size,
            0,
        );
}

export function bundleFiles(outDir) {
    const dir = path.join(outDir, '_expo', 'static', 'js', 'android');
    if (!fs.existsSync(dir)) {
        return [];
    }
    return fs
        .readdirSync(dir)
        .filter(name => name.endsWith('.js'))
        .map(name => path.join(dir, name));
}

// `expo export` rewrites the generated Uniwind types; they are put back so the tree stays clean.
export async function exportAndroid(root, env, outDir) {
    const typesFile = path.join(root, UNIWIND_TYPES);
    const types = fs.readFileSync(typesFile, 'utf8');
    fs.rmSync(outDir, { recursive: true, force: true });
    const started = Date.now();
    const child = spawn(
        process.execPath,
        [
            'scripts/with-slot.mjs',
            'bundle',
            '1',
            '--',
            'node',
            EXPO_CLI,
            'export',
            '--platform',
            'android',
            '--no-bytecode',
            '--output-dir',
            outDir,
        ],
        { cwd: root, env, stdio: ['ignore', 'pipe', 'pipe'] },
    );
    let log = '';
    child.stdout.on('data', chunk => {
        log += chunk;
    });
    child.stderr.on('data', chunk => {
        log += chunk;
    });
    const code = await new Promise(resolve => child.on('close', resolve));
    const ms = Date.now() - started;
    if (fs.readFileSync(typesFile, 'utf8') !== types) {
        fs.writeFileSync(typesFile, types);
    }
    // Node can crash on exit after a complete export on Windows, so the output decides, not the exit code.
    const files = bundleFiles(outDir);
    if (!log.includes('Exported:') || files.length === 0) {
        const tail = log.trimEnd().split('\n').slice(-15).join('\n  ');
        return {
            ok: false,
            ms,
            error: `export failed (exit ${code}):\n  ${tail}`,
        };
    }
    const bundleBytes = files.reduce(
        (sum, file) => sum + fs.statSync(file).size,
        0,
    );
    return { ok: true, ms, files, bundleBytes, totalBytes: sizeOf(outDir) };
}
