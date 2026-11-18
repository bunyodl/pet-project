import { View } from 'react-native';

import { EventFightResultCard } from '@/entities/event';
import type { FightDetailsResponse } from '@/entities/fighter';

interface EventFightCardListProps {
    fights: FightDetailsResponse[];
}

export function EventFightCardList({ fights }: EventFightCardListProps) {
    return (
        <View className="flex-col gap-4">
            {fights.map(fight => (
                <EventFightResultCard key={fight.id} fight={fight} />
            ))}
        </View>
    );
}
