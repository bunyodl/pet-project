import type {
    RoundScoringPhase,
    RoundScoringPhaseInput,
} from '@/shared/types/fight/round-scoring-phase.type';

const LIVE_WINDOW_MS = 12 * 60 * 60 * 1000;

export function getRoundScoringPhase({
    startsAt,
    eventFinished,
    forcePhase,
    now,
}: RoundScoringPhaseInput): RoundScoringPhase {
    if (forcePhase) {
        return forcePhase;
    }
    if (eventFinished) {
        return 'after';
    }
    if (startsAt !== null && Math.abs(startsAt - now) <= LIVE_WINDOW_MS) {
        return 'live';
    }
    return 'before';
}
