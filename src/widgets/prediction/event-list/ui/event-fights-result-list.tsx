import { View } from 'react-native';

import {
    EventCancelledFightList,
    type EventDetailsResponse,
    groupFightCards,
} from '@/entities/event';

import { EventFightCardList } from './event-fight-card-list';
import { EventFightsCardTypeTitle } from './event-fights-card-type-title';

interface EventFightsResultListProps {
    event: EventDetailsResponse;
}

export function EventFightsResultList({ event }: EventFightsResultListProps) {
    const { fightCards, cancelledFights } = event;

    if (!fightCards.length && !cancelledFights.length) return null;

    return (
        <View aria-label="Fight results" className="w-full flex-col gap-8 pb-8">
            {groupFightCards({ fightCards }).map(group => (
                <View key={group.cardType} className="flex-col gap-4">
                    <EventFightsCardTypeTitle cardType={group.cardType} />
                    <EventFightCardList fights={group.fights} />
                </View>
            ))}
            <EventCancelledFightList cancelledFights={cancelledFights} />
        </View>
    );
}
