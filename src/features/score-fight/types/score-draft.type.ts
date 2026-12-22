import type { SavedRound } from '@/shared/api/mock/round-scoring/round-scoring';

export interface CardScore {
    left: number;
    right: number;
}

export interface ScoredRound {
    round: number;
    score: CardScore;
    note: string | null;
}

export interface ScoredDraft {
    rounds: ScoredRound[];
    total: CardScore;
    totalLabel: string;
}

export type ScoreDraft = (rounds: readonly SavedRound[]) => ScoredDraft;
