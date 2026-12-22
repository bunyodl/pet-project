import { View } from 'react-native';

import { Text } from '@/shared/ui/text';

import { LockedRoundRow } from './locked-round-row';

type ScorecardBeforeProps = {
    roundCount: number;
};

export function ScorecardBefore({ roundCount }: ScorecardBeforeProps) {
    const rounds = Array.from({ length: roundCount }, (_, index) => index + 1);

    return (
        <View className="gap-3">
            <Text role="heading" className="text-card-title font-semibold">
                Your Scorecard
            </Text>
            <Text className="text-body-sm text-text-secondary">
                {
                    'Score each round as it ends, or any time after the fight. Cards scored live get a "Scored live" tag.'
                }
            </Text>
            {rounds.map(round => (
                <LockedRoundRow
                    key={round}
                    round={round}
                    caption="Opens when it ends"
                />
            ))}
        </View>
    );
}
