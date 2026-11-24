import type { WeightClassRanking } from '@/shared/api/mock/rankings/rankings';
import { rankingsData } from '@/shared/api/mock/rankings/rankings-data';
import { withLatency } from '@/shared/api/mock/with-latency';
import { getFeatureSource } from '@/shared/config/feature-flags/get-feature-source';

export function getRankings(weightClass: string): Promise<WeightClassRanking> {
    if (getFeatureSource('rankings') === 'mock') {
        return withLatency(
            rankingsData.find(list => list.weightClass === weightClass) ??
                unpublished(weightClass),
        );
    }
    return Promise.reject(new Error('Fighter rankings have no API yet.'));
}

function unpublished(weightClass: string): WeightClassRanking {
    return {
        weightClass,
        organization: 'Apex Combat League',
        sourceUrl: 'https://apexcombat.example.com/rankings',
        updatedAt: null,
        champion: null,
        fighters: [],
    };
}
