import { createAsyncStoragePersister } from '@tanstack/query-async-storage-persister';
import { dehydrate, type Query, type QueryClient } from '@tanstack/react-query';
import type {
    Persister,
    PersistQueryClientProviderProps,
} from '@tanstack/react-query-persist-client';
import Constants from 'expo-constants';

import { QUERY_CACHE_MAX_AGE_MS } from '@/shared/api/query-client';
import { reportError } from '@/shared/lib/error-reporter';
import { queryCacheStorage } from '@/shared/lib/offline/storage';

export const CACHE_SCHEMA_VERSION = '1';
export const QUERY_CACHE_STORAGE_KEY = 'greyball-query-cache';
const KEEP_PAGES_STORAGE_KEY = 'greyball.keep-pages-offline';

const serialize = JSON.stringify;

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

let keepPages = true;
const keepPagesLoaded = queryCacheStorage
    .getItem(KEEP_PAGES_STORAGE_KEY)
    .then(stored => {
        keepPages = stored !== 'off';
    })
    .catch(reportError);

export async function getKeepPagesForOffline(): Promise<boolean> {
    await keepPagesLoaded;
    return keepPages;
}

export async function setKeepPagesForOffline(on: boolean): Promise<void> {
    await keepPagesLoaded;
    keepPages = on;
    await queryCacheStorage.setItem(KEEP_PAGES_STORAGE_KEY, on ? 'on' : 'off');
}

const storagePersister = createAsyncStoragePersister({
    storage: queryCacheStorage,
    key: QUERY_CACHE_STORAGE_KEY,
    throttleTime: 1000,
    serialize,
});

const persister: Persister = {
    ...storagePersister,
    persistClient: client =>
        keepPages ? storagePersister.persistClient(client) : undefined,
};

export const queryPersistOptions: PersistQueryClientProviderProps['persistOptions'] =
    {
        persister,
        maxAge: QUERY_CACHE_MAX_AGE_MS,
        buster: getCacheBuster(),
        dehydrateOptions,
    };

async function savedQueryHashes(): Promise<Set<unknown>> {
    try {
        const stored = await queryCacheStorage.getItem(QUERY_CACHE_STORAGE_KEY);
        const queries: unknown = stored
            ? JSON.parse(stored)?.clientState?.queries
            : undefined;
        return new Set(
            Array.isArray(queries)
                ? queries.map(query => query?.queryHash)
                : undefined,
        );
    } catch {
        return new Set();
    }
}

export async function saveQueryCacheNow(
    queryClient: QueryClient,
): Promise<void> {
    await keepPagesLoaded;
    const saved = keepPages ? undefined : await savedQueryHashes();
    await queryCacheStorage.setItem(
        QUERY_CACHE_STORAGE_KEY,
        serialize({
            buster: getCacheBuster(),
            timestamp: Date.now(),
            clientState: dehydrate(queryClient, {
                ...dehydrateOptions,
                shouldDehydrateQuery: query =>
                    shouldPersistQuery(query) &&
                    (saved === undefined || saved.has(query.queryHash)),
            }),
        }),
    );
}
