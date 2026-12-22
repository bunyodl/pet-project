import { View } from 'react-native';

import { settleNight } from '@/features/xp-penalties';

import type {
    PenaltyNight,
    PenaltyStanding,
} from '@/shared/api/mock/penalties/penalties';
import { Text } from '@/shared/ui/text';

import { PickResultRow } from './pick-result-row';

type PastPicksProps = {
    night: PenaltyNight;
    tier: PenaltyStanding['tier'];
};

export function PastPicks({ night, tier }: PastPicksProps) {
    const picks = settleNight({ ...night, tier });

    return (
        <View className="px-4 pt-6">
            <Text
                role="heading"
                aria-level={2}
                className="text-card-title text-ink mb-1 font-semibold"
            >
                {`Past Picks · ${night.eventName}`}
            </Text>
            {picks.map(pick => (
                <PickResultRow key={pick.id} pick={pick} />
            ))}
        </View>
    );
}
