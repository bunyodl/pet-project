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
    winProbability: WinProbability | null;
    topOutcomes: PredictionOutcomeKey[];
    resultOutcome: PredictionOutcomeKey | null;
    communityAccuracy: CommunityAccuracy | null;
}
