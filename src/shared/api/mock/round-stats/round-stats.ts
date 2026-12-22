import type { RoundScoringPhase } from '@/shared/api/mock/round-scoring/round-scoring';

export interface FighterRoundStats {
    knockdowns: number;
    sigStrikesLanded: number;
    sigStrikesAttempted: number;
    takedownsLanded: number;
    takedownsAttempted: number;
    submissionAttempts: number;
    reversals: number;
    controlSeconds: number;
}

export interface RoundStats {
    round: number;
    left: FighterRoundStats;
    right: FighterRoundStats;
}

export interface FightRoundStats {
    endedRounds: number;
    rounds: RoundStats[];
}

export interface RoundStatsRequest {
    fightId: number;
    roundCount: number;
    phase: RoundScoringPhase;
}
