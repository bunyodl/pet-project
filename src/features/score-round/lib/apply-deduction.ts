import type { FighterSide } from '@/shared/api/mock/round-scoring/round-scoring';

import type { RoundScore } from '../types/round-score.type';

export function applyDeduction(
    score: RoundScore,
    side: FighterSide,
    points: number,
): RoundScore {
    return { ...score, [side]: score[side] - points };
}
