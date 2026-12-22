import type { SavedEvent } from '@/shared/api/mock/saved/saved-event';
import { queryCacheStorage } from '@/shared/lib/offline/storage';

const FIRST_SAVE_KEY = 'greyball.saved-events.first-save-seen';

function storageKey(scope: string): string {
    return `greyball.saved-events.${scope}`;
}

export async function readSavedEvents(scope: string): Promise<SavedEvent[]> {
    const raw = await queryCacheStorage.getItem(storageKey(scope));
    return raw === null ? [] : (JSON.parse(raw) as SavedEvent[]);
}

export function writeSavedEvents(
    scope: string,
    events: SavedEvent[],
): Promise<void> {
    return queryCacheStorage.setItem(storageKey(scope), JSON.stringify(events));
}

export async function hasSeenFirstSave(): Promise<boolean> {
    return (await queryCacheStorage.getItem(FIRST_SAVE_KEY)) !== null;
}

export function markFirstSaveSeen(): Promise<void> {
    return queryCacheStorage.setItem(FIRST_SAVE_KEY, '1');
}
