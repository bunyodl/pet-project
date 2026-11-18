/**
 * @jest-environment node
 */
// tsconfig limits global types to jest; this Node-side test needs Node's.
/// <reference types="node" />
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import {
    findLocksDir,
    release,
    runCommand,
    STALE_MS,
    tryAcquire,
    waitForSlot,
    withSlot,
} from '../../../scripts/with-slot.mjs';

let dir: string;

beforeEach(() => {
    dir = fs.mkdtempSync(path.join(os.tmpdir(), 'with-slot-'));
});

afterEach(() => {
    fs.rmSync(dir, { recursive: true, force: true });
});

const lockFiles = () => fs.readdirSync(dir).filter(f => f.endsWith('.lock'));

const writeSlot = (n: number, record: { pid: number; startedAt: number }) =>
    fs.writeFileSync(
        path.join(dir, `checks-${n}.lock`),
        JSON.stringify(record),
    );

function acquired<T>(owner: T | null): T {
    if (!owner) {
        throw new Error('expected a slot');
    }
    return owner;
}

describe('tryAcquire', () => {
    it('takes a free slot and records its owner', () => {
        const owner = acquired(tryAcquire(dir, 'checks', 2));

        expect(lockFiles()).toEqual(['checks-1.lock']);
        const record = JSON.parse(fs.readFileSync(owner.file, 'utf8'));
        expect(record.pid).toBe(process.pid);

        release(owner);
        expect(lockFiles()).toEqual([]);
    });

    it('takes the next slot when the first is busy', () => {
        writeSlot(1, { pid: process.pid, startedAt: Date.now() });

        const owner = acquired(tryAcquire(dir, 'checks', 2));

        expect(path.basename(owner.file)).toBe('checks-2.lock');
    });

    it('returns null when every slot is held by a live owner', () => {
        writeSlot(1, { pid: process.pid, startedAt: Date.now() });

        expect(tryAcquire(dir, 'checks', 1)).toBeNull();
    });

    it('takes over a slot whose owner is dead', () => {
        writeSlot(1, { pid: 999_999, startedAt: Date.now() });

        const owner = acquired(
            tryAcquire(dir, 'checks', 1, { isAlive: () => false }),
        );

        const record = JSON.parse(fs.readFileSync(owner.file, 'utf8'));
        expect(record.pid).toBe(process.pid);
    });

    it('takes over a slot older than 30 minutes', () => {
        writeSlot(1, {
            pid: process.pid,
            startedAt: Date.now() - STALE_MS - 1000,
        });

        expect(tryAcquire(dir, 'checks', 1)).not.toBeNull();
        expect(lockFiles()).toEqual(['checks-1.lock']);
    });
});

describe('waitForSlot', () => {
    it('waits while full and wakes when a slot file disappears', async () => {
        writeSlot(1, { pid: process.pid, startedAt: Date.now() });
        const log = jest.fn();
        const state: { owner: { file: string } | null } = { owner: null };

        // A one-minute re-check timer: only the folder watch can wake it.
        const waiting = waitForSlot(dir, 'checks', 1, {
            recheckMs: 60_000,
            log,
        }).then((taken: { file: string }) => {
            state.owner = taken;
        });
        await new Promise(resolve => setTimeout(resolve, 200));

        expect(state.owner).toBeNull();
        expect(log).toHaveBeenCalledWith('waiting for a checks slot…');

        fs.rmSync(path.join(dir, 'checks-1.lock'));
        await waiting;

        expect(acquired(state.owner).file).toBe(
            path.join(dir, 'checks-1.lock'),
        );
    });
});

describe('withSlot', () => {
    it('frees the slot when the command fails', async () => {
        const code = await withSlot(
            'checks',
            1,
            () => runCommand('node', ['-e', 'process.exit(3)']),
            { locksDir: dir },
        );

        expect(code).toBe(3);
        expect(lockFiles()).toEqual([]);
    });

    it('frees the slot when the work throws', async () => {
        const work = async () => {
            throw new Error('boom');
        };

        await expect(
            withSlot('checks', 1, work, { locksDir: dir }),
        ).rejects.toThrow('boom');
        expect(lockFiles()).toEqual([]);
    });

    it('runs without locking when there is no locks folder', async () => {
        const work = jest.fn(() => 0);

        await expect(
            withSlot('checks', 1, work, { locksDir: null }),
        ).resolves.toBe(0);
        expect(work).toHaveBeenCalledTimes(1);
    });
});

describe('findLocksDir', () => {
    it('finds nothing outside the shared layout (CI, fresh clone)', () => {
        expect(findLocksDir({ env: {}, cwd: dir })).toBeNull();
    });

    it('finds greyball-mobile-work/locks beside an ancestor', () => {
        const locks = path.join(dir, 'greyball-mobile-work', 'locks');
        const worktree = path.join(dir, 'greyball-mobile-wt', 'GM-001');
        fs.mkdirSync(locks, { recursive: true });
        fs.mkdirSync(worktree, { recursive: true });

        expect(findLocksDir({ env: {}, cwd: worktree })).toBe(locks);
    });

    it('prefers GM_LOCKS_DIR', () => {
        const locks = path.join(dir, 'custom-locks');

        expect(findLocksDir({ env: { GM_LOCKS_DIR: locks }, cwd: dir })).toBe(
            locks,
        );
        expect(fs.existsSync(locks)).toBe(true);
    });
});
