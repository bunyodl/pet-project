import type { QueryClient } from '@tanstack/react-query';

import { queryCacheStorage } from '@/shared/lib/offline/storage';

export const SEARCH_HISTORY_STORAGE_KEY = 'greyball.search-history';
export const SEARCH_HISTORY_QUERY_KEY = ['search-history'] as const;
export const RECENT_VIEWS_STORAGE_KEY = 'greyball.recent-views';

const listeners = new Set<() => void>();

export function onDeviceHistoryCleared(listener: () => void): () => void {
    listeners.add(listener);
    return () => {
        listeners.delete(listener);
    };
}

export async function clearDeviceHistory(queryClient: QueryClient): Promise<void> {
    await Promise.all([
        queryCacheStorage.removeItem(SEARCH_HISTORY_STORAGE_KEY),
        queryCacheStorage.removeItem(RECENT_VIEWS_STORAGE_KEY),
    ]);
    queryClient.removeQueries({ queryKey: SEARCH_HISTORY_QUERY_KEY });
    for (const listener of listeners) {
        listener();
    }
}
