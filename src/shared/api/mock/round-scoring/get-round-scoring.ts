import type {
    RoundScoringRequest,
    RoundScoringState,
} from '@/shared/api/mock/round-scoring/round-scoring';
import {
    BREAK_MS,
    seedDeductions,
    seedEndedRounds,
    seedFans,
} from '@/shared/api/mock/round-scoring/round-scoring-data';
import { getRoundScoringPhase } from '@/shared/api/mock/round-scoring/round-scoring-phase';
import { withLatency } from '@/shared/api/mock/with-latency';
import { getFeatureSource } from '@/shared/config/feature-flags/get-feature-source';

function buildState(request: RoundScoringRequest): RoundScoringState {
    const { fightId, roundCount, now } = request;
    const phase = getRoundScoringPhase(request);
    const endedRounds = {
        before: 0,
        live: seedEndedRounds(fightId, roundCount),
        after: roundCount,
    }[phase];
    const hasNextRound = phase === 'live' && endedRounds < roundCount;

    return {
        phase,
        endedRounds,
        currentRound: hasNextRound ? endedRounds + 1 : null,
        nextRoundStartsAt: hasNextRound ? now + BREAK_MS : null,
        deductions: seedDeductions(fightId),
        fans: seedFans(fightId, endedRounds),
    };
}

export function getRoundScoring(
    request: RoundScoringRequest,
): Promise<RoundScoringState> {
    if (getFeatureSource('roundScoringLive') === 'mock') {
        return withLatency(buildState(request));
    }
    return Promise.reject(new Error('Round scoring has no API yet.'));
}
