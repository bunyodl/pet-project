import type { CardRound, RoundFighter } from '../types/round-score.type';
import { winnerOf } from './winner-of';

export function winnerName(
    scored: CardRound,
    [left, right]: readonly [RoundFighter, RoundFighter],
): string {
    const winner = winnerOf(scored.score);
    if (winner === 'even') {
        return 'Even';
    }
    return winner === 'left' ? left.name : right.name;
}
