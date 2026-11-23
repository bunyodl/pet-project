export const LIST_END_REACHED_THRESHOLD = 0.5;

interface UseListEndReachedOptions {
    hasNextPage: boolean;
    isFetchingNextPage: boolean;
    fetchNextPage: () => void;
    threshold?: number;
}

export function useListEndReached({
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
    threshold = LIST_END_REACHED_THRESHOLD,
}: UseListEndReachedOptions): {
    onEndReached: () => void;
    onEndReachedThreshold: number;
} {
    return {
        onEndReached: () => {
            if (hasNextPage && !isFetchingNextPage) {
                fetchNextPage();
            }
        },
        onEndReachedThreshold: threshold,
    };
}
