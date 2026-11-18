import { View } from 'react-native';

import { type EventSummaryResponse, EventsSliderCard } from '@/entities/event';

import { Carousel, CarouselContent, CarouselItem } from '@/shared/ui/carousel';
import { CarouselInfiniteLoad } from '@/shared/ui/carousel-infinite-load';
import { CarouselNavigationButtons } from '@/shared/ui/carousel-navigation-buttons';

// Web `basis-[388px] pl-2`: a 380-wide card plus the 8 gap before it.
const SLIDE_SIZE = 388;
const SLIDE_GAP = 8;

interface FightWeekEventsSliderInfiniteScroll {
    hasNextPage: boolean;
    isFetchingNextPage: boolean;
    fetchNextPage: () => void;
}

interface EventsSliderProps {
    events: EventSummaryResponse[];
    slideCount?: number;
    infiniteScroll?: FightWeekEventsSliderInfiniteScroll;
}

/**
 * Presentational fight-week events carousel. Accepts pre-filtered events;
 * returns null when the list is empty. Fetch and filter in the parent
 * (e.g. ScheduledEventsSection on the home page).
 */
export function FightWeekEventsSlider({
    events,
    slideCount,
    infiniteScroll,
}: EventsSliderProps) {
    const shouldShowNavigation = events.length > 1;

    if (events.length === 0) {
        return null;
    }

    return (
        <View className="relative my-7.5 w-full flex-col items-center px-6">
            <View className="w-full max-w-[1120px]">
                <Carousel
                    opts={{
                        loop: true,
                        align: 'center',
                    }}
                    slideSize={SLIDE_SIZE}
                    slideGap={SLIDE_GAP}
                    className="w-full"
                >
                    {shouldShowNavigation && (
                        <CarouselNavigationButtons
                            prevButtonClassName="left-4"
                            nextButtonClassName="right-4"
                        />
                    )}

                    {infiniteScroll && slideCount !== undefined && (
                        <CarouselInfiniteLoad
                            slideCount={slideCount}
                            hasNextPage={infiniteScroll.hasNextPage}
                            isFetchingNextPage={
                                infiniteScroll.isFetchingNextPage
                            }
                            fetchNextPage={infiniteScroll.fetchNextPage}
                        />
                    )}

                    <CarouselContent>
                        {events.map((event, index) => (
                            <CarouselItem
                                key={event.id}
                                className="max-h-[233px]"
                            >
                                <EventsSliderCard
                                    event={event}
                                    priority={index === 0}
                                />
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                </Carousel>
            </View>
        </View>
    );
}
