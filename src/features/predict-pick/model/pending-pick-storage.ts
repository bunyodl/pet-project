import { reportError } from '@/shared/lib/error-reporter';
import { queryCacheStorage } from '@/shared/lib/offline/storage';

import { PENDING_PICK_STORAGE_KEY } from '../config/guest-pick-copy';
import type { PendingPick } from '../types/pending-pick.type';

export async function readStoredPendingPick(): Promise<PendingPick | null> {
    try {
        const raw = await queryCacheStorage.getItem(PENDING_PICK_STORAGE_KEY);
        return raw === null ? null : (JSON.parse(raw) as PendingPick);
    } catch (error) {
        reportError(error);
        return null;
    }
}

export async function writeStoredPendingPick(
    pick: PendingPick | null,
): Promise<void> {
    try {
        if (pick === null) {
            await queryCacheStorage.removeItem(PENDING_PICK_STORAGE_KEY);
        } else {
            await queryCacheStorage.setItem(
                PENDING_PICK_STORAGE_KEY,
                JSON.stringify(pick),
            );
        }
    } catch (error) {
        reportError(error);
    }
}
