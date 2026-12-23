import type { FighterSide } from '@/shared/api/mock/round-scoring/round-scoring';

export interface FightScorecardResult {
    decision: string;
    winner: FighterSide | null;
    judged: boolean;
}
