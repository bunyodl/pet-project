import { QueryClient } from '@tanstack/react-query';

export const QUERY_STALE_TIME_MS = 60_000;
export const QUERY_CACHE_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;

declare module '@tanstack/react-query' {
    interface Register {
        // `persist: false` keeps a query out of the saved copy on the phone.
        queryMeta: { persist?: boolean };
    }
}

export function makeQueryClient(): QueryClient {
    return new QueryClient({
        defaultOptions: {
            queries: {
                staleTime: QUERY_STALE_TIME_MS,
                retry: 1,
                // Saved queries come back after a restart; the client must not
                // collect them before the saved copy itself expires.
                gcTime: QUERY_CACHE_MAX_AGE_MS,
            },
            // 'always': offline, the action runs and fails at once. The
            // default would pause it and run it later, a hidden queue.
            mutations: { networkMode: 'always', retry: 0 },
        },
    });
}

let appQueryClient: QueryClient | undefined;

export function getQueryClient(): QueryClient {
    appQueryClient ??= makeQueryClient();
    return appQueryClient;
}
