import { type QueryKey, useInfiniteQuery } from '@tanstack/react-query';

const DEFAULT_INITIAL_PAGE_SIZE = 10;
const DEFAULT_PAGE_SIZE = 5;
const STALE_TIME_MS = 1000 * 60 * 5;

export interface PaginationParams {
    limit: number;
    offset: number;
}

export interface InfiniteQueryPage<TItem> {
    data: TItem[];
    totalCount: number;
}

export interface UseInfiniteEntityQueryOptions<TItem, TParams> {
    queryKey: QueryKey;
    queryFn: (
        params: TParams & PaginationParams,
    ) => Promise<InfiniteQueryPage<TItem>>;
    params?: TParams;
    enabled?: boolean;
    initialPageSize?: number;
    pageSize?: number;
    // `persist: false` keeps the query out of the saved cache.
    meta?: { persist?: boolean };
}

export interface UseInfiniteEntityQueryResult<TItem> {
    data: TItem[];
    isLoading: boolean;
    isFetchingNextPage: boolean;
    hasNextPage: boolean;
    fetchNextPage: () => void;
    error: Error | null;
    isFetching: boolean;
}

function getNextOffset<TItem>(
    lastPage: InfiniteQueryPage<TItem>,
    allPages: InfiniteQueryPage<TItem>[],
): number | undefined {
    const totalFetched = allPages.reduce(
        (acc, page) => acc + page.data.length,
        0,
    );

    return totalFetched >= lastPage.totalCount ? undefined : totalFetched;
}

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
        queryFn: ({ pageParam }) =>
            queryFn({
                ...params,
                limit: pageParam === 0 ? initialPageSize : pageSize,
                offset: pageParam,
            }),
        initialPageParam: 0,
        getNextPageParam: getNextOffset,
        enabled,
        meta,
        staleTime: STALE_TIME_MS,
    });

    return {
        data: query.data?.pages.flatMap(page => page.data) ?? [],
        isLoading: query.isLoading,
        isFetchingNextPage: query.isFetchingNextPage,
        hasNextPage: query.hasNextPage,
        fetchNextPage: query.fetchNextPage,
        error: query.error,
        isFetching: query.isFetching,
    };
}
