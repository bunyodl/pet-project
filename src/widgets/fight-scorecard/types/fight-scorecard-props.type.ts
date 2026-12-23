import type { RoundFighter } from '@/features/score-round';

import type { RoundScoringPhase } from '@/shared/api/mock/round-scoring/round-scoring';
import type { FocusTarget } from '@/shared/ui/overlay-layer';

import type { FightScorecardResult } from './fight-scorecard-result.type';

export interface FightScorecardProps {
    fightId: number;
    discipline: string;
    roundCount: number | null;
    startsAt: number | null;
    eventFinished: boolean;
    fighters: readonly [RoundFighter, RoundFighter];
    now: number;
    forcePhase?: RoundScoringPhase;
    result?: FightScorecardResult;
    className?: string;
    onScoreRound: (round: number, opener: FocusTarget) => void;
}
