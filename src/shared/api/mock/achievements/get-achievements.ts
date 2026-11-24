import type {
    AchievementDef,
    AchievementEntry,
} from '@/shared/api/mock/achievements/achievements';
import { progressData } from '@/shared/api/mock/achievements/achievements-data';
import { catalog } from '@/shared/api/mock/achievements/catalog';
import { withLatency } from '@/shared/api/mock/with-latency';
import { getFeatureSource } from '@/shared/config/feature-flags/get-feature-source';

function toEntry(def: AchievementDef): AchievementEntry {
    const progress = progressData[def.id];
    return {
        ...def,
        holderShare: progress?.holderShare ?? 0,
        current: progress?.current ?? 0,
        earnedAt: progress?.earnedAt ?? null,
    };
}

export function getAchievements(): Promise<AchievementEntry[]> {
    if (getFeatureSource('achievements') === 'mock') {
        return withLatency(catalog.map(toEntry));
    }
    return Promise.reject(new Error('Achievements have no API yet.'));
}
