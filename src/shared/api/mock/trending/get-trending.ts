import type { TrendingSearches } from '@/shared/api/mock/trending/trending';
import { trendingData } from '@/shared/api/mock/trending/trending-data';
import { withLatency } from '@/shared/api/mock/with-latency';
import { getFeatureSource } from '@/shared/config/feature-flags/get-feature-source';

export function getTrending(): Promise<TrendingSearches> {
    if (getFeatureSource('trending') === 'mock') {
        return withLatency(trendingData);
    }
    return Promise.reject(new Error('Trending searches have no API yet.'));
}
