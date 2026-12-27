import EyeOff from 'lucide-react-native/icons/eye-off';
import { View } from 'react-native';

import type { FightPredictionStats } from '@/entities/prediction';

import { getLastName } from '@/shared/lib/strings/get-last-name';
import type { FightDetailsResponse } from '@/shared/types/fight/fight-details-response.type';
import { FanSplit } from '@/shared/ui/fan-split';
import { Icon } from '@/shared/ui/icon';
import { Text } from '@/shared/ui/text';

import { getFighterShare } from '../lib/get-fighter-share';

interface SplitBlockProps {
    fight: FightDetailsResponse;
    stats: FightPredictionStats | undefined;
    blind: boolean;
}

export function SplitBlock({ fight, stats, blind }: SplitBlockProps) {
    if (blind) {
        return (
            <View className="border-border h-10 flex-row items-center justify-center gap-2 rounded-md border border-dashed">
                <Icon as={EyeOff} className="text-text-muted size-4" />
                <Text className="text-body-sm text-text-muted">
                    Blind pick on · split shows after you lock in
                </Text>
            </View>
        );
    }

    const left = getFighterShare(stats, fight.fighter1Card.id);
    const right = getFighterShare(stats, fight.fighter2Card.id);

    if (!stats || left === null || right === null) {
        return null;
    }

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
                rightTone="soft"
                grow
                label={`Community · ${stats.totalPredictions} ${stats.totalPredictions === 1 ? 'pick' : 'picks'}`}
            />
        </View>
    );
}
