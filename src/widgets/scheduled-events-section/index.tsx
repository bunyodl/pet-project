import { useMemo } from 'react';

import { FightWeekEventsSlider } from '@/widgets/fight-week-events-slider';

import {
    EventsErrorState,
    EventsLoadingState,
    FightweekMarquee,
    isAfterFightweekWindow,
    isWithinFightweek,
    useGetEventsInfinite,
} from '@/entities/event';

import { useFightweekEventsBootstrap } from './lib/use-fightweek-events-bootstrap';

/**
 * Fetches scheduled events with infinite pagination and renders both the
 * fightweek marquee and events slider, avoiding duplicate queries.
 * Only featured events with a banner inside the fightweek window are shown.
 */
export function ScheduledEventsSection() {
    const {
        events,
        isLoading,
        error,
        hasNextPage,
        fetchNextPage,
        isFetchingNextPage,
    } = useGetEventsInfinite(
        { status: 'scheduled', featured: true, dateAsc: true },
        { initialPageSize: 10, pageSize: 10 },
    );

    const fightweekEvents = useMemo(
        () =>
            events.filter(
                event =>
                    event.featured &&
                    event.bannerURI &&
                    isWithinFightweek(event.date),
            ),
        [events],
    );

    const isPastFightweekWindow = useMemo(() => {
        const lastEvent = events[events.length - 1];
        return lastEvent ? isAfterFightweekWindow(lastEvent.date) : false;
    }, [events]);

    const isBootstrapComplete =
        !isLoading &&
        (fightweekEvents.length > 0 || !hasNextPage || isPastFightweekWindow);

    useFightweekEventsBootstrap({
        events,
        fightweekEventsCount: fightweekEvents.length,
        hasNextPage,
        isFetchingNextPage,
        fetchNextPage,
    });

    if (isLoading && events.length === 0) {
        return <EventsLoadingState />;
    }

    if (error && events.length === 0) {
        return <EventsErrorState />;
    }

    if (!isBootstrapComplete || fightweekEvents.length === 0) {
        return null;
    }

    return (
        <>
            <FightweekMarquee />
            <FightWeekEventsSlider
                events={fightweekEvents}
                slideCount={fightweekEvents.length}
                infiniteScroll={{
                    hasNextPage,
                    isFetchingNextPage,
                    fetchNextPage,
                }}
            />
        </>
    );
}
