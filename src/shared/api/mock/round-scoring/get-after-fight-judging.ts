import type {
    AfterFightJudging,
    AfterFightJudgingRequest,
} from '@/shared/api/mock/round-scoring/round-scoring';
import {
    seedDeductions,
    seedFanMatch,
    seedJudges,
} from '@/shared/api/mock/round-scoring/round-scoring-data';
import { withLatency } from '@/shared/api/mock/with-latency';
import { getFeatureSource } from '@/shared/config/feature-flags/get-feature-source';

export function getAfterFightJudging({
    fightId,
    roundCount,
    winner,
}: AfterFightJudgingRequest): Promise<AfterFightJudging> {
    if (getFeatureSource('roundScoringAfterFight') === 'mock') {
        return withLatency({
            deductions: seedDeductions(fightId),
            judges: seedJudges(roundCount, winner),
            fanMatchPercent: seedFanMatch(fightId),
        });
    }
    return Promise.reject(new Error('After-fight judging has no API yet.'));
}
