import type { FightResult } from '@/shared/types/fight/fight-result.type';

import type { FightPredictionStats } from './fight-prediction-stats.type';

export interface FightPredictionSummary {
    fightId: number;
    fighter1Id: number;
    fighter1Name: string | null;
    fighter2Id: number;
    fighter2Name: string | null;
    fightType: string | null;
    rounds: string | null;
    result: FightResult | null;
    winnerId: number | null;
    predictionStats: FightPredictionStats;
}
