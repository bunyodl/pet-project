import type { FighterSide, Margin } from '@/shared/api/mock/round-scoring/round-scoring';

import type { RoundFighter } from '../types/round-score.type';
import { formatScore } from './format-score';
import { roundScore } from './round-score';

interface LockRoundLabelParams {
    round: number;
    fighters: readonly [RoundFighter, RoundFighter];
    winner: FighterSide | undefined;
    margin: Margin | undefined;
}

export function lockRoundLabel({ round, fighters, winner, margin }: LockRoundLabelParams): string {
    if (winner === undefined || margin === undefined) {
        return `Lock Round ${round}`;
    }
    const name = fighters[winner === 'left' ? 0 : 1].name;
    return `Lock Round ${round}: ${name} ${formatScore(roundScore(winner, margin))}`;
}
