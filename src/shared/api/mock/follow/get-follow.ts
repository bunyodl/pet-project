import type { FollowChange } from '@/shared/api/mock/follow/follow';
import { withLatency } from '@/shared/api/mock/with-latency';
import { getFeatureSource } from '@/shared/config/feature-flags/get-feature-source';

export async function sendFollowChanges(
    changes: FollowChange[],
): Promise<void> {
    if (getFeatureSource('follow') !== 'mock') {
        throw new Error('Follow has no API yet.');
    }
    await withLatency(changes);
}
