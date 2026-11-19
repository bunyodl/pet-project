import type { PredictedMethod } from '../config/predicted-methods';

export type CommunityPredictionOutcomeFighter = 'fighter1' | 'fighter2';

/**
 * Which community prediction layout to render:
 * - empty: nobody has predicted the fight yet
 * - open: predictions are open, the top pick is highlighted
 * - locked: predictions are closed but the result is not in yet, no highlighting
 * - result: the result is published, cards are tagged against it
 */
export type CommunityPredictionPhase = 'empty' | 'open' | 'locked' | 'result';

export type CommunityPredictionTag = 'result' | 'your-pick' | 'community';

export interface CommunityPredictionOutcomeOption {
    id: string;
    fighter: CommunityPredictionOutcomeFighter;
    method: PredictedMethod;
    count: number;
    percent: number;
    percentLabel: string;
    /** Blue highlight for the most predicted outcome before the fight */
    isHighlighted: boolean;
    /** Faded because it is neither the result, your pick nor the community pick */
    isDimmed: boolean;
    tags: CommunityPredictionTag[];
    /**
     * Grade of the user's pick when the card carries the `your-pick` tag: `ungraded` when
     * the API has no result outcome to grade against (e.g. Result Unspecified), else null.
     */
    pickGrade: 'correct' | 'wrong' | 'ungraded' | null;
}

export interface CommunityPredictionWinProbability {
    fighter1Percent: number;
    fighter2Percent: number;
}

export interface CommunityPredictionView {
    phase: CommunityPredictionPhase;
    /** Single most predicted fighter outcome, centered above the grid on desktop */
    featuredOption: CommunityPredictionOutcomeOption | null;
    fighterOptions: CommunityPredictionOutcomeOption[];
    winProbability: CommunityPredictionWinProbability | null;
}
