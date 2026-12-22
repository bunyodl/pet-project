import { View } from 'react-native';

import type { FanRound } from '@/shared/api/mock/round-scoring/round-scoring';
import { FanSplit } from '@/shared/ui/fan-split';
import { Text } from '@/shared/ui/text';

import type { RoundFighter } from '../types/round-score.type';

type FansOnRoundProps = {
    fans: FanRound;
    fighters: readonly [RoundFighter, RoundFighter];
};

export function FansOnRound({ fans, fighters }: FansOnRoundProps) {
    const [left, right] = fighters;
    const leftEntry = { name: left.name, percent: fans.leftPercent };
    const rightEntry = { name: right.name, percent: fans.rightPercent };
    const [lead, trail] =
        fans.rightPercent > fans.leftPercent
            ? [rightEntry, leftEntry]
            : [leftEntry, rightEntry];

    return (
        <View className="gap-2">
            <FanSplit
                leftPercent={fans.leftPercent}
                rightPercent={fans.rightPercent}
                drawPercent={fans.drawPercent}
                label={`Fans on Round ${fans.round} · ${fans.cards} live cards`}
            />
            <Text className="text-caption text-text-muted text-center">
                {`${lead.name} ${lead.percent}% / ${trail.name} ${trail.percent}%`}
            </Text>
            <Text className="text-caption text-text-muted text-center">
                {`${fans.tenEightPercent}% scored it 10-8`}
            </Text>
        </View>
    );
}
