import type { LiveBout } from '@/shared/api/mock/live-event/live-bout';
import { liveBoutData } from '@/shared/api/mock/live-event/live-bout-data';
import { withLatency } from '@/shared/api/mock/with-latency';
import { getFeatureSource } from '@/shared/config/feature-flags/get-feature-source';

export function getLiveBout(): Promise<LiveBout> {
    if (getFeatureSource('liveRounds') === 'mock') {
        return withLatency(liveBoutData);
    }
    return Promise.reject(new Error('Live bouts have no API yet.'));
}
