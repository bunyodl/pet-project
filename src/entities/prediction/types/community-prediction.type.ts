import type { PredictedMethod } from '../config/predicted-methods';
import type { CommunityAccuracy } from './community-accuracy.type';
import type { OutcomeStats } from './outcome-stats.type';
import type { PredictionOutcomeKey } from './prediction-outcome-key.type';
import type { WinProbability } from './win-probability.type';

export interface MethodPrediction {
    method: PredictedMethod;
    fighter1Percent: number;
    fighter2Percent: number;
}

export interface CommunityPrediction {
    fightId: number;
    totalVotes: number;
    predictedWinnerName: string | null;
    predictedMethod: string | null;
    /** True when the top outcomes are tied and no community majority can be determined. */
    isTied: boolean;
    methods: MethodPrediction[];
    outcomes: OutcomeStats[];
    /** Fighter IDs as the API orders them, so fighter1/fighter2 fields map to the right card */
    fighter1Id: number;
    fighter2Id: number;
    winProbability: WinProbability | null;
    topOutcomes: PredictionOutcomeKey[];
    resultOutcome: PredictionOutcomeKey | null;
    communityAccuracy: CommunityAccuracy | null;
}
