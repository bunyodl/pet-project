// Runs a command inside one of a fixed number of named slots, so parallel
// agents on one laptop do not all start heavy checks at once.
// Usage: node scripts/with-slot.mjs <name> <max> -- <command…>
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

export const STALE_MS = 30 * 60 * 1000;
const RECHECK_MS = 5000;
const NOTICE_MS = 30 * 1000;

/**
 * The shared locks folder, or null when there is none (CI, fresh clone).
 * @param {{ env?: Record<string, string | undefined>, cwd?: string }} [where]
 */
export function findLocksDir({ env = process.env, cwd = process.cwd() } = {}) {
    if (env.GM_LOCKS_DIR) {
        fs.mkdirSync(env.GM_LOCKS_DIR, { recursive: true });
        return env.GM_LOCKS_DIR;
    }
    let dir = path.resolve(cwd);
    while (true) {
        const candidate = path.join(dir, 'greyball-mobile-work', 'locks');
        if (fs.existsSync(candidate)) {
            return candidate;
        }
        const parent = path.dirname(dir);
        if (parent === dir) {
            return null;
        }
        dir = parent;
    }
}

export function isPidAlive(pid) {
    try {
        process.kill(pid, 0);
        return true;
    } catch (error) {
        // EPERM: the process exists but belongs to someone else.
        return error.code === 'EPERM';
    }
}

function readSlot(file) {
    try {
        const data = JSON.parse(fs.readFileSync(file, 'utf8'));
        if (Number.isInteger(data.pid) && Number.isFinite(data.startedAt)) {
            return data;
        }
    } catch {
        // Missing, half-written or foreign content: judged by mtime below.
    }
    return null;
}

/** A slot is stale when its owner is dead or it is older than STALE_MS. */
export function isSlotStale(file, { now = Date.now(), isAlive = isPidAlive }) {
    const slot = readSlot(file);
    if (slot) {
        return now - slot.startedAt > STALE_MS || !isAlive(slot.pid);
    }
    try {
        return now - fs.statSync(file).mtimeMs > STALE_MS;
    } catch {
        return false;
    }
}

function createSlot(file, owner) {
    try {
        const fd = fs.openSync(file, 'wx');
        fs.writeSync(fd, JSON.stringify(owner));
        fs.closeSync(fd);
        return true;
    } catch (error) {
        if (error.code === 'EEXIST' || error.code === 'EPERM') {
            return false;
        }
        throw error;
    }
}

// Moves a stale slot aside atomically, so two waiters cannot both take it
// over; if the moved file turns out to be fresh (taken over in between),
// it is put back.
function removeStaleSlot(file, options) {
    if (!isSlotStale(file, options)) {
        return;
    }
    const aside = `${file}.${process.pid}.${Date.now()}.stale`;
    try {
        fs.renameSync(file, aside);
    } catch {
        return;
    }
    if (!isSlotStale(aside, options)) {
        try {
            fs.linkSync(aside, file);
        } catch {
            // Someone created the slot meanwhile; the fresh owner keeps
            // running without a file, which only loosens the limit once.
        }
    }
    fs.rmSync(aside, { force: true });
}

/** Takes a free (or stale) slot; returns its owner record or null. */
export function tryAcquire(locksDir, name, max, options = {}) {
    const { now = Date.now(), pid = process.pid } = options;
    for (let n = 1; n <= max; n++) {
        const file = path.join(locksDir, `${name}-${n}.lock`);
        const owner = { file, pid, startedAt: now };
        const record = { pid, startedAt: now };
        if (createSlot(file, record)) {
            return owner;
        }
        removeStaleSlot(file, { now, isAlive: options.isAlive });
        if (createSlot(file, record)) {
            return owner;
        }
    }
    return null;
}

/** Frees a slot, but only while it still belongs to this owner. */
export function release(owner) {
    const slot = readSlot(owner.file);
    if (slot?.pid === owner.pid && slot.startedAt === owner.startedAt) {
        fs.rmSync(owner.file, { force: true });
    }
}

/**
 * Waits for a slot: retries when a slot file disappears and on a timer
 * (for stale slots and missed watch events), never in a busy loop.
 */
export function waitForSlot(locksDir, name, max, options = {}) {
    const {
        recheckMs = RECHECK_MS,
        noticeMs = NOTICE_MS,
        log = message => console.error(message),
        isAlive,
    } = options;
    const attempt = () =>
        tryAcquire(locksDir, name, max, { isAlive, now: Date.now() });
    const first = attempt();
    if (first) {
        return Promise.resolve(first);
    }
    return new Promise((resolve, reject) => {
        let watcher;
        let done = false;
        const finish = (error, owner) => {
            done = true;
            watcher?.close();
            clearInterval(recheck);
            clearInterval(notice);
            error ? reject(error) : resolve(owner);
        };
        const check = () => {
            if (done) {
                return;
            }
            try {
                const owner = attempt();
                if (owner) {
                    finish(null, owner);
                }
            } catch (error) {
                finish(error);
            }
        };
        const recheck = setInterval(check, recheckMs);
        const notice = setInterval(
            () => log(`waiting for a ${name} slot…`),
            noticeMs,
        );
        log(`waiting for a ${name} slot…`);
        try {
            watcher = fs.watch(locksDir, check);
            watcher.on('error', () => watcher.close());
        } catch {
            // Watching is an optimisation; the timer still re-checks.
        }
    });
}

/** Runs fn while holding a slot; no locking when locksDir is null. */
export async function withSlot(name, max, fn, options = {}) {
    const locksDir =
        options.locksDir === undefined ? findLocksDir() : options.locksDir;
    if (!locksDir) {
        return fn();
    }
    const owner = await waitForSlot(locksDir, name, max, options);
    const onExit = () => release(owner);
    const onSignal = signal => {
        release(owner);
        process.exit(signal === 'SIGINT' ? 130 : 143);
    };
    process.on('exit', onExit);
    process.on('SIGINT', onSignal);
    process.on('SIGTERM', onSignal);
    try {
        return await fn();
    } finally {
        release(owner);
        process.off('exit', onExit);
        process.off('SIGINT', onSignal);
        process.off('SIGTERM', onSignal);
    }
}

function quoteForShell(arg) {
    return /^[\w@%+=:,./\\-]+$/.test(arg)
        ? arg
        : `"${arg.replace(/"/g, '\\"')}"`;
}

/** Runs a command with inherited stdio; resolves with its exit code. */
export function runCommand(command, args, options = {}) {
    return new Promise(resolve => {
        const isNode = command === 'node';
        // Windows needs a shell to find .cmd shims such as `pnpm` or `npx`.
        const useShell = process.platform === 'win32' && !isNode;
        const child = useShell
            ? spawn([command, ...args].map(quoteForShell).join(' '), {
                  stdio: 'inherit',
                  shell: true,
                  ...options,
              })
            : spawn(isNode ? process.execPath : command, args, {
                  stdio: 'inherit',
                  ...options,
              });
        // If this process exits early (a signal), take the command down too.
        const stopChild = () => child.kill();
        process.on('exit', stopChild);
        const settle = code => {
            process.off('exit', stopChild);
            resolve(code);
        };
        child.on('error', error => {
            console.error(`Failed to start ${command}: ${error.message}`);
            settle(1);
        });
        child.on('close', code => settle(code ?? 1));
    });
}

export function parseArgs(argv) {
    const separator = argv.indexOf('--');
    const [name, maxText] = argv.slice(0, separator === -1 ? 2 : separator);
    const command = separator === -1 ? [] : argv.slice(separator + 1);
    const max = Number(maxText);
    if (!name || !Number.isInteger(max) || max < 1 || command.length === 0) {
        return null;
    }
    return { name, max, command };
}

async function main() {
    const parsed = parseArgs(process.argv.slice(2));
    if (!parsed) {
        console.error(
            'Usage: node scripts/with-slot.mjs <name> <max> -- <command…>',
        );
        process.exit(2);
    }
    const [command, ...args] = parsed.command;
    const code = await withSlot(parsed.name, parsed.max, () =>
        runCommand(command, args),
    );
    process.exit(code);
}

if (path.basename(process.argv[1] ?? '') === 'with-slot.mjs') {
    main().catch(error => {
        console.error(error);
        process.exit(1);
    });
}
