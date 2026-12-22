import type {
    LiveRound,
    LiveRoundRequest,
} from '@/shared/api/mock/live-round/live-round';
import { seedLiveRound } from '@/shared/api/mock/live-round/live-round-data';
import { withLatency } from '@/shared/api/mock/with-latency';
import { getFeatureSource } from '@/shared/config/feature-flags/get-feature-source';

export function getLiveRound(
    request: LiveRoundRequest,
): Promise<LiveRound | null> {
    if (getFeatureSource('liveRounds') === 'mock') {
        return withLatency(seedLiveRound(request));
    }
    return Promise.reject(new Error('Live rounds have no API yet.'));
}
