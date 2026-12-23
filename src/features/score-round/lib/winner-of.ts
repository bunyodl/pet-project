import type { FighterSide } from '@/shared/api/mock/round-scoring/round-scoring';

import type { RoundScore } from '../types/round-score.type';

export function winnerOf(score: RoundScore): FighterSide | 'even' {
    if (score.left === score.right) {
        return 'even';
    }
    return score.left > score.right ? 'left' : 'right';
}
