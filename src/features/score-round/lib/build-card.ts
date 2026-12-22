import type {
    RefereeDeduction,
    SavedRound,
} from '@/shared/api/mock/round-scoring/round-scoring';

import type { CardRound, RoundScore } from '../types/round-score.type';
import { applyDeduction } from './apply-deduction';
import { cardTotal } from './card-total';
import { roundScore } from './round-score';

export function buildCard(
    saved: readonly SavedRound[],
    deductions: readonly RefereeDeduction[],
): { rounds: CardRound[]; total: RoundScore } {
    const rounds = saved.map(({ round, winner, margin }) => {
        const entered = roundScore(winner, margin);
        const score = deductions
            .filter(deduction => deduction.round === round)
            .reduce(
                (current, { side, points }) =>
                    applyDeduction(current, side, points),
                entered,
            );
        return { round, winner, margin, entered, score };
    });
    return { rounds, total: cardTotal(rounds.map(({ score }) => score)) };
}
