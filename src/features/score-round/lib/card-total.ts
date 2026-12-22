import type { RoundScore } from '../types/round-score.type';

export function cardTotal(scores: readonly RoundScore[]): RoundScore {
    return scores.reduce(
        (total, score) => ({
            left: total.left + score.left,
            right: total.right + score.right,
        }),
        { left: 0, right: 0 },
    );
}
