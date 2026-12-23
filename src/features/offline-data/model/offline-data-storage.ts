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
import { clearImageCache, readImageCacheBytes } from './image-cache';

export async function readOfflineDataSize(): Promise<OfflineDataSize> {
    const size = measureOfflineData(await queryCacheStorage.getItem(QUERY_CACHE_STORAGE_KEY));
    const imageBytes = readImageCacheBytes();
    return {
        totalBytes: size.totalBytes + imageBytes,
        partBytes: { ...size.partBytes, images: imageBytes },
    };
}

export async function clearOfflineData(queryClient: QueryClient): Promise<void> {
    queryClient.removeQueries({
        predicate: query => shouldPersistQuery(query) && query.queryHash !== SESSION_QUERY_HASH,
    });
    await Promise.all([saveQueryCacheNow(queryClient), clearImageCache()]);
}
