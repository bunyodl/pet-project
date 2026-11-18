import { View } from 'react-native';

import {
    type EventSummaryResponse,
    UpcomingEventsEmptyState,
    UpcomingEventsErrorState,
    UpcomingEventsLoadingState,
    UpcomingEventsSliderCard,
    useGetEventsInfinite,
} from '@/entities/event';

import { Carousel, CarouselContent, CarouselItem } from '@/shared/ui/carousel';
import { CarouselInfiniteLoad } from '@/shared/ui/carousel-infinite-load';
import { TypographyH2 } from '@/shared/ui/typography';

interface UpcomingEventsSliderInfiniteScroll {
    hasNextPage: boolean;
    isFetchingNextPage: boolean;
    fetchNextPage: () => void;
}

interface UpcomingEventsSliderProps {
    events: EventSummaryResponse[];
    title?: string;
    infiniteScroll?: UpcomingEventsSliderInfiniteScroll;
}

const FRAME = 'w-full flex-col items-center px-6 py-5';
const INNER = 'w-full max-w-[1120px]';
const TITLE = 'mb-4 w-full';

/**
 * Base upcoming events slider component that accepts events as props.
 * Use GlobalUpcomingEventsSlider or OrganizationUpcomingEventsSlider for fetching data.
 */
export function UpcomingEventsSlider({
    events,
    title = 'Coming up next',
    infiniteScroll,
}: UpcomingEventsSliderProps) {
    if (events.length === 0) {
        return (
            <View className={FRAME}>
                <View className={INNER}>
                    <TypographyH2 className={TITLE}>{title}</TypographyH2>
                    <UpcomingEventsEmptyState />
                </View>
            </View>
        );
    }

    // Web's arrow buttons are `disabledOnMobile`: none below 768 px.
    return (
        <View className={FRAME}>
            <View className={INNER}>
                <TypographyH2 className={TITLE}>{title}</TypographyH2>
                <View className="relative w-full">
                    <Carousel
                        opts={{
                            align: 'start',
                            loop: true,
                            slidesToScroll: 1,
                        }}
                        slideSize={199}
                        slideGap={12}
                        className="w-full"
                    >
                        {infiniteScroll && (
                            <CarouselInfiniteLoad
                                slideCount={events.length}
                                hasNextPage={infiniteScroll.hasNextPage}
                                isFetchingNextPage={
                                    infiniteScroll.isFetchingNextPage
                                }
                                fetchNextPage={infiniteScroll.fetchNextPage}
                            />
                        )}

                        <CarouselContent>
                            {events.map(event => (
                                <CarouselItem key={event.id}>
                                    <UpcomingEventsSliderCard event={event} />
                                </CarouselItem>
                            ))}
                        </CarouselContent>
                    </Carousel>
                </View>
            </View>
        </View>
    );
}

/**
 * Global upcoming events slider that fetches scheduled events globally.
 * Used on the home page.
 */
export function GlobalUpcomingEventsSlider() {
    const {
        events,
        isLoading: isEventsDataLoading,
        error: eventsError,
        hasNextPage,
        fetchNextPage,
        isFetchingNextPage,
    } = useGetEventsInfinite(
        { status: 'scheduled', featured: true, dateAsc: true },
        { initialPageSize: 10, pageSize: 10 },
    );

    if (isEventsDataLoading) {
        return (
            <View className={FRAME}>
                <View className={INNER}>
                    <TypographyH2 className={TITLE}>
                        Coming up next
                    </TypographyH2>
                    <UpcomingEventsLoadingState />
                </View>
            </View>
        );
    }

    // Web shows the error whenever the query failed; here saved events stay
    // on screen when a refetch fails offline (R48).
    if (eventsError && events.length === 0) {
        return (
            <View className={FRAME}>
                <View className={INNER}>
                    <TypographyH2 className={TITLE}>
                        Coming up next
                    </TypographyH2>
                    <UpcomingEventsErrorState />
                </View>
            </View>
        );
    }

    return (
        <UpcomingEventsSlider
            events={events}
            infiniteScroll={{
                hasNextPage,
                isFetchingNextPage,
                fetchNextPage,
            }}
        />
    );
}
