import type { FighterSide, Margin } from '@/shared/api/mock/round-scoring/round-scoring';

export interface RoundScore {
    left: number;
    right: number;
}

export type ScoringRules = 'rounds' | 'fight' | 'none';

export interface RoundFighter {
    name: string;
    fullName: string;
    imageUri: string | null;
}

export interface RoundClock {
    endedRounds: number;
    nextRoundStartsAt: number | null;
    now: number;
}

export interface CardRound {
    round: number;
    winner: FighterSide;
    margin: Margin;
    entered: RoundScore;
    score: RoundScore;
}
