import { type QueryKey, useInfiniteQuery } from '@tanstack/react-query';

import {
    getLimitForPageOffset,
    getOffsetBasedNextPageParam,
} from '@/shared/lib/infinite-query-offset-pagination';

// Default pagination sizes (used as fallbacks)
const DEFAULT_INITIAL_PAGE_SIZE = 10;
const DEFAULT_PAGE_SIZE = 5;

export interface PaginationParams {
    limit: number;
    offset: number;
}

export interface InfiniteQueryPage<TItem> {
    /** Array of items for this page */
    data: TItem[];
    /** Total count of all items (for pagination) */
    totalCount: number;
}

export interface UseInfiniteEntityQueryOptions<TItem, TParams> {
    /** Unique query key for caching */
    queryKey: QueryKey;
    /** Function to fetch data - receives pagination params merged with custom params */
    queryFn: (
        params: TParams & PaginationParams,
    ) => Promise<InfiniteQueryPage<TItem>>;
    /** Additional params to pass to queryFn (e.g., search query, filters) */
    params?: TParams;
    /** Whether the query should execute */
    enabled?: boolean;
    /** Number of items to fetch on first page (default: 10) */
    initialPageSize?: number;
    /** Number of items to fetch on subsequent pages (default: 5) */
    pageSize?: number;
    /** Passed to the query; `persist: false` keeps it out of the saved cache */
    meta?: { persist?: boolean };
}

export interface UseInfiniteEntityQueryResult<TItem> {
    /** Flattened array of all fetched items */
    data: TItem[];
    /** Whether the initial fetch is loading */
    isLoading: boolean;
    /** Whether fetching next page */
    isFetchingNextPage: boolean;
    /** Whether there are more pages to fetch */
    hasNextPage: boolean;
    /** Function to fetch next page */
    fetchNextPage: () => void;
    /** Any error that occurred */
    error: Error | null;
    /** Whether the query is currently fetching (initial or next page) */
    isFetching: boolean;
}

/**
 * Generic infinite query hook for offset-based pagination.
 * Reusable across different entity types (fighters, organizations, events).
 *
 * TItem is the type of individual items (e.g., SearchResultEntity).
 * The hook returns data as TItem[] (flattened from all pages).
 *
 * @example
 * ```ts
 * const { data, fetchNextPage, hasNextPage } = useInfiniteEntityQuery<SearchResultEntity, { name: string }>({
 *   queryKey: ['fighters', searchQuery],
 *   queryFn: async ({ limit, offset, name }) => {
 *     const response = await getFighters({ name, limit, offset })
 *     return { data: response.data.fighters, totalCount: response.data.fighterCount }
 *   },
 *   params: { name: searchQuery },
 *   enabled: searchQuery.length >= 2,
 *   initialPageSize: 10,
 *   pageSize: 5,
 * })
 * ```
 */
export function useInfiniteEntityQuery<TItem, TParams = object>({
    queryKey,
    queryFn,
    params = {} as TParams,
    enabled = true,
    initialPageSize = DEFAULT_INITIAL_PAGE_SIZE,
    pageSize = DEFAULT_PAGE_SIZE,
    meta,
}: UseInfiniteEntityQueryOptions<
    TItem,
    TParams
>): UseInfiniteEntityQueryResult<TItem> {
    const query = useInfiniteQuery({
        queryKey,
        queryFn: async ({ pageParam }) => {
            const offset = pageParam;
            const limit = getLimitForPageOffset(
                offset,
                initialPageSize,
                pageSize,
            );

            return queryFn({
                ...params,
                limit,
                offset,
            });
        },
        initialPageParam: 0,
        getNextPageParam: getOffsetBasedNextPageParam,
        enabled,
        meta,
        staleTime: 1000 * 60 * 5, // 5 minutes
    });

    // Flatten all pages into a single array
    const flattenedData: TItem[] =
        query.data?.pages.flatMap(page => page.data) ?? [];

    return {
        data: flattenedData,
        isLoading: query.isLoading,
        isFetchingNextPage: query.isFetchingNextPage,
        hasNextPage: query.hasNextPage,
        fetchNextPage: query.fetchNextPage,
        error: query.error,
        isFetching: query.isFetching,
    };
}
