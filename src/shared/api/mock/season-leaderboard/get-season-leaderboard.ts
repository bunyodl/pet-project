import type { SeasonLeaderboard } from '@/shared/api/mock/season-leaderboard/season-leaderboard';
import { seasonLeaderboardData } from '@/shared/api/mock/season-leaderboard/season-leaderboard-data';
import { withLatency } from '@/shared/api/mock/with-latency';
import { getFeatureSource } from '@/shared/config/feature-flags/get-feature-source';

export function getSeasonLeaderboard(): Promise<SeasonLeaderboard> {
    if (getFeatureSource('seasonLeaderboard') === 'mock') {
        return withLatency(seasonLeaderboardData);
    }
    return Promise.reject(new Error('The season leaderboard has no API yet.'));
}
