import type { ReactNode } from 'react';
import { View } from 'react-native';

import type { EventDetailsResponse } from '@/entities/event';

import { EventChips } from './event-chips';
import { EventFinishedBanner } from './event-finished-banner';
import { EventHeroPoster } from './event-hero-poster';
import { EventOrganizerRow } from './event-organizer-row';
import { EventTitleBlock } from './event-title-block';
import { EventUpcomingBlock } from './event-upcoming-block';

type EventHeroProps = {
    event: EventDetailsResponse;
    actions?: ReactNode;
    remindSlot?: ReactNode;
};

export function EventHero({ event, actions, remindSlot }: EventHeroProps) {
    const upcoming =
        event.status !== 'finished' && event.status !== 'cancelled';

    return (
        <View>
            <EventHeroPoster event={event} actions={actions} />
            <View className="gap-3.5 px-4 pt-5.5">
                <EventChips event={event} />
                <EventTitleBlock event={event} />
                <EventOrganizerRow organization={event.organization} />
            </View>
            {upcoming ? (
                <EventUpcomingBlock event={event} remindSlot={remindSlot} />
            ) : null}
            {event.status === 'finished' ? (
                <EventFinishedBanner eventSlug={event.slug} />
            ) : null}
        </View>
    );
}
