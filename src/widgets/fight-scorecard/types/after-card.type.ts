import type {
    FighterSide,
    SavedRound,
} from '@/shared/api/mock/round-scoring/round-scoring';

export type AfterCardBody =
    | { kind: 'rounds'; rounds: readonly SavedRound[] }
    | { kind: 'fight'; winner: FighterSide };

export interface AfterCard {
    scoredLive: boolean;
    card: AfterCardBody;
}
