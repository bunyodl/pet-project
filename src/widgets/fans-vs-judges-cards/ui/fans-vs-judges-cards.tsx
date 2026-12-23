import { View } from 'react-native';

import type { RoundScore } from '@/features/score-round';

import type { FansVsJudges } from '@/shared/api/mock/fans-vs-judges/fans-vs-judges';
import { Text } from '@/shared/ui/text';

import { buildCardRows, buildJudgeTiles } from '../lib/build-card-rows';
import { CardShareRow } from './card-share-row';
import { JudgeTile } from './judge-tile';

interface FansVsJudgesCardsProps {
    data: FansVsJudges;
    userTotal: RoundScore | null;
}

export function FansVsJudgesCards({ data, userTotal }: FansVsJudgesCardsProps) {
    return (
        <View aria-label="Fan cards" className="gap-2.5">
            {buildCardRows(data, userTotal).map(row => (
                <CardShareRow key={row.score} {...row} />
            ))}
            <View className="mt-1 flex-row gap-2">
                {buildJudgeTiles(data).map(tile => (
                    <JudgeTile key={tile.label} {...tile} />
                ))}
            </View>
            <Text className="text-micro text-text-muted">
                Under each judge: how many fans turned in the same card.
            </Text>
        </View>
    );
}
