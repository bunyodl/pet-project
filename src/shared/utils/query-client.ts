import { MutationCache, QueryCache, QueryClient } from '@tanstack/react-query';
import { toast } from 'sonner-native';

import { extractApiErrorMessage } from '@/shared/utils/extract-api-error';

export const QUERY_STALE_TIME_MS = 60_000;
export const QUERY_CACHE_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;

const ACTION_FAILED_MESSAGE = 'Something went wrong. Please try again.';

declare module '@tanstack/react-query' {
    interface Register {
        // `persist: false` keeps a query out of the saved copy on the phone.
        queryMeta: { persist?: boolean; errorToast?: string };
        // `silentError: true`: the caller shows the failure itself.
        mutationMeta: { silentError?: boolean };
    }
}

export function makeQueryClient(): QueryClient {
    return new QueryClient({
        // A failed action always tells the user, unless the mutation handles
        // its own error. A failed query toasts only with `meta.errorToast`;
        // others show their screen's error state.
        queryCache: new QueryCache({
            onError: (error, query) => {
                const fallback = query.meta?.errorToast;
                if (fallback)
                    toast.error(extractApiErrorMessage(error, fallback));
            },
        }),
        mutationCache: new MutationCache({
            onError: (error, _variables, _onMutateResult, mutation) => {
                if (mutation.options.onError || mutation.meta?.silentError) {
                    return;
                }
                toast.error(
                    extractApiErrorMessage(error, ACTION_FAILED_MESSAGE),
                );
            },
        }),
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
