import { View } from 'react-native';

import type { FightDetailsResponse } from '@/entities/fighter';
import type { FightPredictionStats } from '@/entities/prediction';

import { FanSplit } from '@/shared/ui/fan-split';
import { Text } from '@/shared/ui/text';

import { getFighterShare } from '../lib/get-fighter-share';
import { getLastName } from '../lib/get-last-name';

type SplitBlockProps = {
    fight: FightDetailsResponse;
    stats: FightPredictionStats | undefined;
    blind: boolean;
};

export function SplitBlock({ fight, stats, blind }: SplitBlockProps) {
    if (blind) {
        return (
            <Text className="text-body-sm text-text-muted text-center">
                Blind pick on · split shows after you lock in
            </Text>
        );
    }

    const left = getFighterShare(stats, fight.fighter1Card.id);
    const right = getFighterShare(stats, fight.fighter2Card.id);

    if (!stats || left === null || right === null) return null;

    return (
        <View className="gap-1.5">
            <View className="flex-row justify-between">
                <Text className="text-micro text-text-muted font-semibold">
                    {getLastName(fight.fighter1Card.fullName)}
                </Text>
                <Text className="text-micro text-text-muted font-semibold">
                    {getLastName(fight.fighter2Card.fullName)}
                </Text>
            </View>
            <FanSplit
                leftPercent={left}
                rightPercent={right}
                label={`Community · ${stats.totalPredictions} ${stats.totalPredictions === 1 ? 'pick' : 'picks'}`}
            />
        </View>
    );
}
