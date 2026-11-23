import type { FightDetailsResponse } from '@/entities/fighter';
import type { FightPredictionSummary } from '@/entities/prediction';

function getLastName(fullName: string): string {
    return fullName.trim().split(/\s+/).at(-1) ?? fullName;
}

export function getLeaderLabel(
    fight: FightDetailsResponse,
    summary: FightPredictionSummary | undefined,
): string | null {
    const stats = summary?.predictionStats;

    if (!stats || stats.totalPredictions === 0) return null;

    const { winnerVotes } = stats;
    const { fighter1Percentage, fighter2Percentage } = winnerVotes;

    if (fighter1Percentage === fighter2Percentage) return null;

    const leaderId =
        fighter1Percentage > fighter2Percentage
            ? winnerVotes.fighter1Id
            : winnerVotes.fighter2Id;
    const leader = [fight.fighter1Card, fight.fighter2Card].find(
        card => card.id === leaderId,
    );

    if (!leader) return null;

    const share = Math.round(Math.max(fighter1Percentage, fighter2Percentage));

    return `${share}% ${getLastName(leader.fullName)}`;
}
