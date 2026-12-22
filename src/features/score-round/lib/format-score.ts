import type { RoundScore } from '../types/round-score.type';

export function formatScore(score: RoundScore): string {
    return `${Math.max(score.left, score.right)}-${Math.min(score.left, score.right)}`;
}
