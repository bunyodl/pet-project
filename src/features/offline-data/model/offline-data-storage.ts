import type { QueryClient } from '@tanstack/react-query';

import {
    QUERY_CACHE_STORAGE_KEY,
    saveQueryCacheNow,
    shouldPersistQuery,
} from '@/shared/lib/offline/query-persistence';
import { queryCacheStorage } from '@/shared/lib/offline/storage';

import { SESSION_QUERY_HASH } from '../config/offline-data-parts';
import { measureOfflineData } from '../lib/measure-offline-data';
import type { OfflineDataSize } from '../types/offline-data-size.type';

export async function readOfflineDataSize(): Promise<OfflineDataSize> {
    return measureOfflineData(
        await queryCacheStorage.getItem(QUERY_CACHE_STORAGE_KEY),
    );
}

export async function clearOfflineData(
    queryClient: QueryClient,
): Promise<void> {
    queryClient.removeQueries({
        predicate: query =>
            shouldPersistQuery(query) && query.queryHash !== SESSION_QUERY_HASH,
    });
    await saveQueryCacheNow(queryClient);
}
