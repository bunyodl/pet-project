import type { RoundScoringPhase } from '@/shared/api/mock/round-scoring/round-scoring';

export interface FightStatsProps {
    fightId: number;
    roundCount: number | null;
    startsAt: number | null;
    eventFinished: boolean;
    now: number;
    forcePhase?: RoundScoringPhase;
    className?: string;
}
