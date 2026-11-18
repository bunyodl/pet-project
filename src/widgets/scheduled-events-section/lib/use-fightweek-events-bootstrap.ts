import { useEffect } from 'react';

import { isAfterFightweekWindow } from '@/entities/event';

interface UseFightweekEventsBootstrapOptions {
    events: { date: string | null | undefined }[];
    fightweekEventsCount: number;
    hasNextPage: boolean;
    isFetchingNextPage: boolean;
    fetchNextPage: () => void;
}

/**
 * Auto-fetches additional pages when no fightweek matches are found yet.
 * Stops when the last fetched event date is past the fightweek window.
 */
export function useFightweekEventsBootstrap({
    events,
    fightweekEventsCount,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
}: UseFightweekEventsBootstrapOptions): void {
    const lastEvent = events[events.length - 1];
    const isPastFightweekWindow =
        events.length > 0 && isAfterFightweekWindow(lastEvent?.date);

    const shouldFetchMore =
        fightweekEventsCount === 0 &&
        hasNextPage &&
        !isFetchingNextPage &&
        !isPastFightweekWindow;

    useEffect(() => {
        if (shouldFetchMore) {
            fetchNextPage();
        }
    }, [shouldFetchMore, fetchNextPage]);
}
