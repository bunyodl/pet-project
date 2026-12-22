import { useState } from 'react';
import { View } from 'react-native';

import type { RoundScoringPhase } from '@/shared/api/mock/round-scoring/round-scoring';
import { StatSplit } from '@/shared/ui/stat-split';
import { Text } from '@/shared/ui/text';

import { SHEET_STAT_KEYS } from '../config/round-stats';
import { buildStatRows } from '../lib/build-stat-rows';
import { useRoundStats } from '../model/hooks/use-round-stats';
import { RoundStatsHidden } from './round-stats-hidden';

type RoundStatsSlotProps = {
    fightId: number;
    round: number;
    roundCount: number;
    phase: RoundScoringPhase;
    scoreBlind: boolean;
};

export function RoundStatsSlot({
    fightId,
    round,
    roundCount,
    phase,
    scoreBlind,
}: RoundStatsSlotProps) {
    const [shown, setShown] = useState(false);
    const { data } = useRoundStats({ fightId, roundCount, phase });

    if (!data || data.rounds.length === 0) return null;
    const stats = data.rounds.find(entry => entry.round === round);

    return (
        <View className="bg-surface-subtle border-divider gap-1 rounded-lg border px-3.5 py-2.5">
            {stats === undefined ? (
                <Text className="text-caption text-text-muted py-1">
                    Stats for this round aren’t in yet. You can still score it
                    from what you saw.
                </Text>
            ) : scoreBlind && !shown ? (
                <RoundStatsHidden round={round} onShow={() => setShown(true)} />
            ) : (
                buildStatRows(stats, SHEET_STAT_KEYS).map(row => (
                    <StatSplit
                        key={row.key}
                        label={row.label}
                        left={row.left}
                        right={row.right}
                        leftText={row.leftText}
                        rightText={row.rightText}
                        className="py-1"
                    />
                ))
            )}
        </View>
    );
}
