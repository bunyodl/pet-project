import { View } from 'react-native';

import { useRoundStats } from '@/features/score-round';

import { getRoundScoringPhase } from '@/shared/api/mock/round-scoring/round-scoring-phase';
import { getFeatureSource } from '@/shared/config/feature-flags/get-feature-source';

import type { FightStatsProps } from '../types/fight-stats-props.type';
import { FightStatsContent } from './fight-stats-content';
import { FightStatsSkeleton } from './fight-stats-skeleton';

export function FightStats({
    fightId,
    roundCount,
    startsAt,
    eventFinished,
    now,
    forcePhase,
    className,
}: FightStatsProps) {
    const request = { fightId, roundCount: roundCount ?? 0 };
    const phase =
        getFeatureSource('roundStats') === 'mock'
            ? getRoundScoringPhase({ ...request, startsAt, eventFinished, forcePhase, now })
            : 'before';
    const { data, isLoading } = useRoundStats({ ...request, phase });

    if (isLoading) {
        return <FightStatsSkeleton className={className} />;
    }
    if (!data || data.rounds.length === 0) {
        return null;
    }

    return (
        <View className={className}>
            <FightStatsContent stats={data} live={phase === 'live'} />
        </View>
    );
}
