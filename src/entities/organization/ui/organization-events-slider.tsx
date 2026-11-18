import { View } from 'react-native';

import { type EventSummaryResponse, EventsSliderCard } from '@/entities/event';

import { Text } from '@/shared/ui/text';

import type { OrganizationEventResponse } from '../types/organization-event-responses.type';

interface OrganizationFightweekEventsSliderProps {
    events: OrganizationEventResponse[];
}

/**
 * Fight week event of the organization page: shows the first event passed in.
 * The parent filters to fight-week events.
 */
export function OrganizationEventsSlider({
    events,
}: OrganizationFightweekEventsSliderProps) {
    if (events.length === 0) return null;

    return (
        <View className="w-full">
            <Text
                role="heading"
                aria-level={2}
                className="text-foreground mb-4 text-xl font-semibold"
            >
                Fight week
            </Text>
            <View className="flex-col gap-4">
                {events.slice(0, 1).map(event => (
                    <EventsSliderCard
                        key={event.id}
                        event={event as EventSummaryResponse}
                    />
                ))}
            </View>
        </View>
    );
}
