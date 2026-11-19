import type { CommunityAccuracy } from './community-accuracy.type';
import type { OutcomeStats } from './outcome-stats.type';
import type { PredictionOutcomeKey } from './prediction-outcome-key.type';
import type { TopPrediction } from './top-prediction.type';
import type { WinProbability } from './win-probability.type';
import type { WinnerVoteStats } from './winner-vote-stats.type';

export interface FightPredictionStats {
    fightId: number;
    totalPredictions: number;
    outcomes: OutcomeStats[];
    topPrediction: TopPrediction | null;
    winnerVotes: WinnerVoteStats;
    underdogFighterId: number | null;
    /** Null when no vote names a winner */
    winProbability: WinProbability | null;
    /** Every outcome tied for the highest vote count (one item when there is a clear top pick) */
    topOutcomes: PredictionOutcomeKey[];
    /** The published result as a prediction outcome; null before the result or when it has no outcome */
    resultOutcome: PredictionOutcomeKey | null;
    /** Null before the result, with no votes, or when resultOutcome is null */
    communityAccuracy: CommunityAccuracy | null;
}
