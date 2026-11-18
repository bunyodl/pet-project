import { useEffect } from 'react';

const NEAR_END_THRESHOLD = 4;

interface UseCarouselNearEndInfiniteScrollOptions {
    lastVisibleIndex: number | null;
    slideCount: number;
    hasNextPage: boolean;
    isFetchingNextPage: boolean;
    fetchNextPage: () => void;
}

export function useCarouselNearEndInfiniteScroll({
    lastVisibleIndex,
    slideCount,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
}: UseCarouselNearEndInfiniteScrollOptions): void {
    useEffect(() => {
        const isNearEnd =
            lastVisibleIndex !== null &&
            lastVisibleIndex >= slideCount - NEAR_END_THRESHOLD;

        // isFetchingNextPage is the intentional dedupe guard before fetchNextPage
        if (isNearEnd && hasNextPage && !isFetchingNextPage) {
            fetchNextPage();
        }
    }, [
        lastVisibleIndex,
        slideCount,
        hasNextPage,
        isFetchingNextPage,
        fetchNextPage,
    ]);
}
