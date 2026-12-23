import { MutationCache, QueryCache, QueryClient } from '@tanstack/react-query';

import { extractApiErrorMessage } from '@/shared/api/extract-api-error';
import { showToast } from '@/shared/ui/show-toast';

export const QUERY_STALE_TIME_MS = 60_000;
export const QUERY_CACHE_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;

const ACTION_FAILED_MESSAGE = "That didn't go through. Try again in a moment.";

declare module '@tanstack/react-query' {
    interface Register {
        queryMeta: { persist?: boolean; errorToast?: string };
        mutationMeta: { silentError?: boolean };
    }
}

export function makeQueryClient(): QueryClient {
    return new QueryClient({
        queryCache: new QueryCache({
            onError: (error, query) => {
                const fallback = query.meta?.errorToast;
                if (fallback) {
                    showToast({ message: extractApiErrorMessage(error, fallback), tone: 'loss' });
                }
            },
        }),
        mutationCache: new MutationCache({
            onError: (...args) => {
                const [error, , , mutation] = args;
                if (mutation.options.onError || mutation.meta?.silentError) {
                    return;
                }
                showToast({
                    message: extractApiErrorMessage(error, ACTION_FAILED_MESSAGE),
                    tone: 'loss',
                });
            },
        }),
        defaultOptions: {
            queries: {
                staleTime: QUERY_STALE_TIME_MS,
                retry: 1,
                gcTime: QUERY_CACHE_MAX_AGE_MS,
            },
            // 'always': offline, an action fails at once instead of waiting in TanStack's paused queue.
            mutations: { networkMode: 'always', retry: 0 },
        },
    });
}

let appQueryClient: QueryClient | undefined;

export function getQueryClient(): QueryClient {
    appQueryClient ??= makeQueryClient();
    return appQueryClient;
}
