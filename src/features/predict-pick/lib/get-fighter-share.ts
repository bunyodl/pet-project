import type { FightPredictionStats } from '@/entities/prediction';

export function getFighterShare(
    stats: FightPredictionStats | undefined,
    fighterId: number,
): number | null {
    if (!stats || stats.totalPredictions === 0) {
        return null;
    }

    const votes = stats.winnerVotes;
    if (votes.fighter1Id === fighterId) {
        return Math.round(votes.fighter1Percentage);
    }
    if (votes.fighter2Id === fighterId) {
        return Math.round(votes.fighter2Percentage);
    }

    return null;
}
