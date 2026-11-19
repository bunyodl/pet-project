import { View } from 'react-native';

import {
    type EventSummaryResponse,
    isWithinFightweek,
    UpcomingEventsSliderCard,
} from '@/entities/event';

import { Carousel, CarouselContent, CarouselItem } from '@/shared/ui/carousel';
import { Text } from '@/shared/ui/text';

import type { OrganizationEventResponse } from '../types/organization-event-responses.type';

// Web `basis-[199px] pl-3`: a 187-wide card plus the 12 gap before it.
const SLIDE_SIZE = 199;
const SLIDE_GAP = 12;

interface OrganizationUpcomingEventsSliderProps {
    events: OrganizationEventResponse[];
    organizationName?: string;
}

/**
 * Scheduled events of the organization page in a horizontal carousel.
 */
export function OrganizationUpcomingEventsSlider({
    events,
    organizationName,
}: OrganizationUpcomingEventsSliderProps) {
    // The first fight-week event with a banner is shown above, not here.
    const firstFightweekEvent = events.find(
        event => event.bannerURI && isWithinFightweek(event.date),
    );
    const upcomingEvents = firstFightweekEvent
        ? events.filter(event => event.id !== firstFightweekEvent.id)
        : events;
    if (upcomingEvents.length === 0) return null;

    const title = organizationName
        ? `Scheduled ${organizationName} events`
        : 'Scheduled events';

    return (
        <View className="w-full">
            <Text
                role="heading"
                aria-level={2}
                className="text-foreground mb-4 text-xl font-semibold"
            >
                {title}
            </Text>
            <Carousel
                opts={{ align: 'start', loop: true, slidesToScroll: 1 }}
                slideSize={SLIDE_SIZE}
                slideGap={SLIDE_GAP}
                className="w-full"
            >
                <CarouselContent>
                    {upcomingEvents.map(event => (
                        <CarouselItem key={event.id}>
                            <UpcomingEventsSliderCard
                                event={event as EventSummaryResponse}
                            />
                        </CarouselItem>
                    ))}
                </CarouselContent>
            </Carousel>
        </View>
    );
}
