import { View } from 'react-native';

import type { FightDetailsResponse } from '@/entities/fighter';

import { Card } from '@/shared/ui/card';

import { getEventFightOutcome } from '../../lib/get-event-fight-outcome';
import {
    EventFightResultContent,
    EventFightResultContentRounds,
    EventFightResultContentTitle,
} from './event-fight-result-content';
import { EventFighterCard } from './event-fighter-card';

interface EventFightResultCardProps {
    fight: FightDetailsResponse;
}

export function EventFightResultCard({ fight }: EventFightResultCardProps) {
    const { fighter1Outcome, fighter2Outcome, resultOutcome } =
        getEventFightOutcome(fight);
    const variant = fight.cardType === 'Main Event' ? 'featured' : 'default';

    return (
        <Card className="border-line-1 bg-surface-2 relative w-full items-center justify-between gap-1.5 border p-6 pt-4 shadow-none">
            <View className="items-center gap-1">
                <EventFightResultContentTitle fight={fight} />
                <EventFightResultContentRounds rounds={fight.rounds} />
            </View>

            <View className="relative w-full flex-row items-start justify-between">
                <EventFighterCard
                    fighter={fight.fighter1Card}
                    fighterOutcome={fighter1Outcome}
                    variant={variant}
                    position="left"
                />
                <EventFightResultContent
                    fight={fight}
                    resultOutcome={resultOutcome}
                />
                <EventFighterCard
                    fighter={fight.fighter2Card}
                    fighterOutcome={fighter2Outcome}
                    variant={variant}
                    position="right"
                />
            </View>
        </Card>
    );
}
