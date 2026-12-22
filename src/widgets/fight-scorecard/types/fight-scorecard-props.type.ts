import type { RoundFighter } from '@/features/score-round';

import type { RoundScoringPhase } from '@/shared/api/mock/round-scoring/round-scoring';

export interface FightScorecardProps {
    fightId: number;
    discipline: string;
    roundCount: number | null;
    startsAt: number | null;
    eventFinished: boolean;
    fighters: readonly [RoundFighter, RoundFighter];
    now: number;
    forcePhase?: RoundScoringPhase;
    className?: string;
    onScoreRound: (round: number) => void;
}
