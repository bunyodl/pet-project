import type { Penalties } from '@/shared/api/mock/penalties/penalties';
import { PENALTIES } from '@/shared/api/mock/penalties/penalties-data';
import { withLatency } from '@/shared/api/mock/with-latency';
import { getFeatureSource } from '@/shared/config/feature-flags/get-feature-source';

export function getPenalties(): Promise<Penalties> {
    if (getFeatureSource('penalties') === 'mock') {
        return withLatency(PENALTIES);
    }
    return Promise.reject(new Error('XP penalties have no API yet.'));
}
