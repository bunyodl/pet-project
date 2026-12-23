import type { FightSplit } from '@/widgets/fight-who-you-got';

import type { FightPredictionSummary } from '@/entities/prediction';

interface BuildSplitParams {
    summary: FightPredictionSummary | undefined;
    leftFighterId: number;
}

export function buildSplit({ summary, leftFighterId }: BuildSplitParams): FightSplit | null {
    const stats = summary?.predictionStats;
    const votes = stats?.winnerVotes;

    if (!stats || !votes || stats.totalPredictions === 0) {
        return null;
    }
    if (votes.fighter1Votes + votes.fighter2Votes === 0) {
        return null;
    }

    const leftPercent = Math.round(
        votes.fighter1Id === leftFighterId ? votes.fighter1Percentage : votes.fighter2Percentage,
    );

    return {
        leftPercent,
        rightPercent: 100 - leftPercent,
        totalPicks: stats.totalPredictions,
    };
}
