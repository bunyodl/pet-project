import type { InfiniteQueryPage } from '@/shared/hooks/use-infinite-entity-query';

export function getLimitForPageOffset(
    offset: number,
    initialPageSize: number,
    pageSize: number,
): number {
    return offset === 0 ? initialPageSize : pageSize;
}

export function getOffsetBasedNextPageParam<TItem>(
    lastPage: InfiniteQueryPage<TItem>,
    allPages: InfiniteQueryPage<TItem>[],
): number | undefined {
    // Calculate total items fetched so far
    const totalFetched = allPages.reduce(
        (acc, page) => acc + page.data.length,
        0,
    );

    // If we've fetched all items, return undefined to indicate no more pages
    if (totalFetched >= lastPage.totalCount) {
        return undefined;
    }

    // Otherwise, return the next offset to fetch
    return totalFetched;
}
