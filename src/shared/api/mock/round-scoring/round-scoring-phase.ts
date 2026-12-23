import type {
    RoundScoringPhase,
    RoundScoringRequest,
} from '@/shared/api/mock/round-scoring/round-scoring';

const LIVE_WINDOW_MS = 12 * 60 * 60 * 1000;

export function getRoundScoringPhase({
    startsAt,
    eventFinished,
    forcePhase,
    now,
}: RoundScoringRequest): RoundScoringPhase {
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
