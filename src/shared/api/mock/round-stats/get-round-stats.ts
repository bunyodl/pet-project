import type {
    FightRoundStats,
    RoundStatsRequest,
} from '@/shared/api/mock/round-stats/round-stats';
import { seedRoundStats } from '@/shared/api/mock/round-stats/round-stats-data';
import { withLatency } from '@/shared/api/mock/with-latency';
import { getFeatureSource } from '@/shared/config/feature-flags/get-feature-source';

export function getRoundStats(
    request: RoundStatsRequest,
): Promise<FightRoundStats> {
    if (getFeatureSource('roundStats') === 'mock') {
        return withLatency(seedRoundStats(request));
    }
    return Promise.reject(new Error('Round stats have no API yet.'));
}
