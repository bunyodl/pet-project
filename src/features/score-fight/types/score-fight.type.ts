import type {
    FighterSide,
    Margin,
    SavedRound,
} from '@/shared/api/mock/round-scoring/round-scoring';

export type FightRules = 'rounds' | 'fight';

export interface ScoreFightFighter {
    name: string;
    fullName: string;
    imageUri: string | null;
}

export interface RoundPick {
    winner?: FighterSide;
    margin?: Margin;
}

export type Scorecard =
    | { fightId: number; scoredLive: boolean; rounds: SavedRound[] }
    | { fightId: number; scoredLive: false; winner: FighterSide };
