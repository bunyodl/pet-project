import type {
    RefereeDeduction,
    RoundScoringState,
} from '@/shared/api/mock/round-scoring/round-scoring';

export function toAfterState(
    roundCount: number,
    deductions: RefereeDeduction[],
): RoundScoringState {
    return {
        phase: 'after',
        endedRounds: roundCount,
        currentRound: null,
        nextRoundStartsAt: null,
        deductions,
        fans: [],
    };
}
