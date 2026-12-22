import type {
    FansVsJudges,
    FansVsJudgesRequest,
} from '@/shared/api/mock/fans-vs-judges/fans-vs-judges';
import { seedFansVsJudges } from '@/shared/api/mock/fans-vs-judges/fans-vs-judges-data';
import { withLatency } from '@/shared/api/mock/with-latency';
import { getFeatureSource } from '@/shared/config/feature-flags/get-feature-source';

export function getFansVsJudges(
    request: FansVsJudgesRequest,
): Promise<FansVsJudges> {
    if (getFeatureSource('fansVsJudges') === 'mock') {
        return withLatency(seedFansVsJudges(request));
    }
    return Promise.reject(new Error('Fans vs Judges has no API yet.'));
}
