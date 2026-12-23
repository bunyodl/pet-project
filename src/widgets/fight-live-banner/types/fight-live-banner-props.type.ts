import type { RoundScoringPhase } from '@/shared/api/mock/round-scoring/round-scoring';
import type { FocusTarget } from '@/shared/ui/overlay-layer';

export interface FightLiveBannerProps {
    fightId: number;
    discipline: string;
    roundCount: number | null;
    startsAt: number | null;
    eventFinished: boolean;
    forcePhase?: RoundScoringPhase;
    className?: string;
    onScore: (round: number, opener: FocusTarget) => void;
}
