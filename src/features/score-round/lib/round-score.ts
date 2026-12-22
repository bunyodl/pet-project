import type {
    FighterSide,
    Margin,
} from '@/shared/api/mock/round-scoring/round-scoring';

import { MUST_POINTS } from '../config/scoring';
import type { RoundScore } from '../types/round-score.type';

export function roundScore(winner: FighterSide, margin: Margin): RoundScore {
    const loser = MUST_POINTS - margin;
    return winner === 'left'
        ? { left: MUST_POINTS, right: loser }
        : { left: loser, right: MUST_POINTS };
}
