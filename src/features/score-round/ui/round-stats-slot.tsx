import { type ReactNode, useState } from 'react';
import { Pressable, View } from 'react-native';

import { Text } from '@/shared/ui/text';

type RoundStatsSlotProps = {
    round: number;
    scoreBlind: boolean;
    children?: ReactNode;
};

export function RoundStatsSlot({
    round,
    scoreBlind,
    children,
}: RoundStatsSlotProps) {
    const [shown, setShown] = useState(false);

    if (!scoreBlind || shown) return children ?? null;

    return (
        <View className="bg-surface flex-row items-center justify-between gap-3 rounded-lg px-4 py-3">
            <Text className="text-caption text-text-muted flex-1">
                {`Round ${round} stats hidden · Score blind is on`}
            </Text>
            <Pressable
                role="button"
                hitSlop={8}
                onPress={() => setShown(true)}
                className="active:opacity-70"
            >
                <Text className="text-caption text-primary-text font-semibold">
                    Show
                </Text>
            </Pressable>
        </View>
    );
}
