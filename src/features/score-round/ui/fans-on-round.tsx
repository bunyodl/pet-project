import { View } from 'react-native';

import type { FanRound } from '@/shared/api/mock/round-scoring/round-scoring';
import { FanSplit } from '@/shared/ui/fan-split';
import { Text } from '@/shared/ui/text';

import type { RoundFighter } from '../types/round-score.type';

interface FansOnRoundProps {
    fans: FanRound;
    fighters: readonly [RoundFighter, RoundFighter];
}

export function FansOnRound({ fans, fighters }: FansOnRoundProps) {
    const [left, right] = fighters;

    return (
        <View className="gap-2">
            <FanSplit
                leftPercent={fans.leftPercent}
                rightPercent={fans.rightPercent}
                drawPercent={fans.drawPercent}
                rightTone="soft"
                grow
                label={`Fans on Round ${fans.round} · ${fans.cards} live cards`}
            />
            <View className="flex-row justify-between">
                <Text className="text-micro text-text-muted">
                    {`${left.name} ${fans.leftPercent}%`}
                </Text>
                <Text className="text-micro text-text-muted">
                    {`${fans.tenEightPercent}% scored it 10-8`}
                </Text>
                <Text className="text-micro text-text-muted">
                    {`${right.name} ${fans.rightPercent}%`}
                </Text>
            </View>
        </View>
    );
}
