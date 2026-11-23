import type { PredictedMethod } from '../config/predicted-methods';

export type CommunityPredictionOutcomeFighter = 'fighter1' | 'fighter2';

export type CommunityPredictionPhase = 'empty' | 'open' | 'locked' | 'result';

export type CommunityPredictionTag = 'result' | 'your-pick' | 'community';

export interface CommunityPredictionOutcomeOption {
    id: string;
    fighter: CommunityPredictionOutcomeFighter;
    method: PredictedMethod;
    count: number;
    percent: number;
    percentLabel: string;
    isHighlighted: boolean;
    isDimmed: boolean;
    tags: CommunityPredictionTag[];
    pickGrade: 'correct' | 'wrong' | 'ungraded' | null;
}

export interface CommunityPredictionWinProbability {
    fighter1Percent: number;
    fighter2Percent: number;
}

export interface CommunityPredictionView {
    phase: CommunityPredictionPhase;
    featuredOption: CommunityPredictionOutcomeOption | null;
    fighterOptions: CommunityPredictionOutcomeOption[];
    winProbability: CommunityPredictionWinProbability | null;
}
