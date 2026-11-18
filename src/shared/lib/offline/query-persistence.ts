import { createAsyncStoragePersister } from '@tanstack/query-async-storage-persister';
import { dehydrate, type Query, type QueryClient } from '@tanstack/react-query';
import type { PersistQueryClientProviderProps } from '@tanstack/react-query-persist-client';
import Constants from 'expo-constants';

import {
    queryCacheStorage,
    toStringStorage,
} from '@/shared/lib/storage/storage';
import { QUERY_CACHE_MAX_AGE_MS } from '@/shared/utils/query-client';

export const CACHE_SCHEMA_VERSION = '1';
export const QUERY_CACHE_STORAGE_KEY = 'greyball-query-cache';

const serialize = JSON.stringify;
const cacheStorage = toStringStorage(queryCacheStorage);

// A new app version or a new saved format drops the old copy.
export function getCacheBuster(): string {
    return `${Constants.expoConfig?.version ?? 'unknown'}-${CACHE_SCHEMA_VERSION}`;
}

export function shouldPersistQuery(query: Query): boolean {
    return query.state.status === 'success' && query.meta?.persist !== false;
}

const dehydrateOptions = {
    shouldDehydrateQuery: shouldPersistQuery,
    shouldDehydrateMutation: () => false,
};

const persister = createAsyncStoragePersister({
    storage: cacheStorage,
    key: QUERY_CACHE_STORAGE_KEY,
    throttleTime: 1000,
    serialize,
});

export const queryPersistOptions: PersistQueryClientProviderProps['persistOptions'] =
    {
        persister,
        maxAge: QUERY_CACHE_MAX_AGE_MS,
        buster: getCacheBuster(),
        dehydrateOptions,
    };

// For session end: the throttled persister may still be waiting to write, so
// the private data must leave the disk now, in the persister's own format.
export function saveQueryCacheNow(queryClient: QueryClient): void {
    cacheStorage.setItem(
        QUERY_CACHE_STORAGE_KEY,
        serialize({
            buster: getCacheBuster(),
            timestamp: Date.now(),
            clientState: dehydrate(queryClient, dehydrateOptions),
        }),
    );
}
