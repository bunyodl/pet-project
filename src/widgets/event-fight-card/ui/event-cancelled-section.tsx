import { View } from 'react-native';

import { BoutCard } from '@/entities/event';

import type { FightDetailsResponse } from '@/shared/types/fight/fight-details-response.type';

import { getCancelledBoutLabel } from '../lib/get-bout-label';
import { toBoutFighter } from '../lib/to-bout-fighter';
import { EventSectionHeading } from './event-section-heading';

export function EventCancelledSection({
    fights,
}: {
    fights: FightDetailsResponse[];
}) {
    return (
        <View className="gap-2.5 pt-5.5">
            <EventSectionHeading
                title="Cancelled Bouts"
                detail={`${fights.length} ${fights.length === 1 ? 'bout' : 'bouts'}`}
            />
            {fights.map(fight => (
                <BoutCard
                    key={fight.id}
                    variant="cancelled"
                    label={getCancelledBoutLabel(fight)}
                    fighterA={toBoutFighter(fight.fighter1Card)}
                    fighterB={toBoutFighter(fight.fighter2Card)}
                />
            ))}
        </View>
    );
}
