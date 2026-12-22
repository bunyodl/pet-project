import { reportError } from '@/shared/lib/error-reporter';
import { queryCacheStorage } from '@/shared/lib/offline/storage';

import { SEARCH_HISTORY_STORAGE_KEY } from '../config/search-history';

function isStringList(value: unknown): value is string[] {
    return (
        Array.isArray(value) && value.every(item => typeof item === 'string')
    );
}

export async function readRecentSearches(): Promise<string[]> {
    try {
        const raw = await queryCacheStorage.getItem(SEARCH_HISTORY_STORAGE_KEY);
        const parsed: unknown = raw === null ? [] : JSON.parse(raw);
        return isStringList(parsed) ? parsed : [];
    } catch (error) {
        reportError(error);
        return [];
    }
}

export async function writeRecentSearches(recents: string[]): Promise<void> {
    await queryCacheStorage.setItem(
        SEARCH_HISTORY_STORAGE_KEY,
        JSON.stringify(recents),
    );
}
