import { showToast } from '@/shared/ui/show-toast';

import { PENDING_PICK_EXPIRED_MESSAGE } from '../config/guest-pick-copy';
import { isPendingPickStale } from '../lib/is-pending-pick-stale';
import type { ApplyPendingResult, PendingPick } from '../types/pending-pick.type';
import { readStoredPendingPick, writeStoredPendingPick } from './pending-pick-storage';

const listeners = new Set<() => void>();
let current: PendingPick | null = null;
let changedBeforeHydration = false;
let hydration: Promise<void> | null = null;
let sending = false;

function set(next: PendingPick | null) {
    changedBeforeHydration = true;
    current = next;
    for (const listener of listeners) {
        listener();
    }
}

function dropExpired(): Promise<void> {
    set(null);
    showToast({ message: PENDING_PICK_EXPIRED_MESSAGE });
    return writeStoredPendingPick(null);
}

function hydrate(): Promise<void> {
    hydration ??= readStoredPendingPick().then(async stored => {
        if (changedBeforeHydration || stored === null) {
            return;
        }
        if (isPendingPickStale(stored, Date.now())) {
            await dropExpired();
            return;
        }
        set(stored);
    });

    return hydration;
}

export function subscribePendingPick(listener: () => void): () => void {
    listeners.add(listener);
    void hydrate();

    return () => {
        listeners.delete(listener);
    };
}

export function getPendingPick(): PendingPick | null {
    return current;
}

export async function savePendingPick(pick: PendingPick): Promise<void> {
    await hydrate();
    set(pick);
    await writeStoredPendingPick(pick);
}

export async function discardPendingPick(): Promise<void> {
    await hydrate();
    set(null);
    await writeStoredPendingPick(null);
}

export async function applyPendingPick(
    send: (pick: PendingPick) => Promise<unknown>,
): Promise<ApplyPendingResult> {
    await hydrate();
    const pick = current;
    if (pick === null) {
        return 'none';
    }
    if (isPendingPickStale(pick, Date.now())) {
        await dropExpired();
        return 'expired';
    }
    if (sending) {
        return 'busy';
    }

    sending = true;
    try {
        await send(pick);
        if (current === pick) {
            await discardPendingPick();
        }
        return 'applied';
    } finally {
        sending = false;
    }
}
