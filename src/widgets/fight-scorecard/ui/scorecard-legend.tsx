import { View } from 'react-native';

import type { RoundFighter } from '@/features/score-round';

import { Text } from '@/shared/ui/text';

type ScorecardLegendProps = {
    fighters: readonly [RoundFighter, RoundFighter];
};

export function ScorecardLegend({ fighters }: ScorecardLegendProps) {
    const [left, right] = fighters;

    return (
        <View className="flex-row items-center gap-4">
            <View className="flex-row items-center gap-1.5">
                <View aria-hidden className="bg-primary size-2 rounded-full" />
                <Text className="text-caption text-text-muted">
                    {left.name}
                </Text>
            </View>
            <View className="flex-row items-center gap-1.5">
                <View aria-hidden className="bg-ink size-2 rounded-full" />
                <Text className="text-caption text-text-muted">
                    {right.name}
                </Text>
            </View>
        </View>
    );
}
