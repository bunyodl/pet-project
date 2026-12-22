import type {
    AchievementUnlock,
    EarnedAchievement,
} from '@/shared/api/mock/achievement-unlock/achievement-unlock';
import { achievementUnlockSeed } from '@/shared/api/mock/achievement-unlock/achievement-unlock-data';
import { progressData } from '@/shared/api/mock/achievements/achievements-data';
import { catalog } from '@/shared/api/mock/achievements/catalog';
import { withLatency } from '@/shared/api/mock/with-latency';
import { getFeatureSource } from '@/shared/config/feature-flags/get-feature-source';

const NO_API = 'Achievement unlocks have no API yet.';

function toEarned(id: string): EarnedAchievement | null {
    const def = catalog.find(item => item.id === id);
    if (!def) return null;
    return {
        id: def.id,
        name: def.name,
        icon: def.icon,
        rarity: def.rarity,
        holderShare: progressData[def.id]?.holderShare ?? 0,
        unlockedTonight: def.id === achievementUnlockSeed.unlockId,
    };
}

export function seededAchievementUnlock(): AchievementUnlock | null {
    const earned = toEarned(achievementUnlockSeed.unlockId);
    return earned ? { ...earned, story: achievementUnlockSeed.story } : null;
}

export function getEarnedTonight(): Promise<EarnedAchievement[]> {
    if (getFeatureSource('achievements') === 'mock') {
        return withLatency(
            achievementUnlockSeed.earnedTonightIds
                .map(toEarned)
                .filter(item => item !== null),
        );
    }
    return Promise.reject(new Error(NO_API));
}

export function getAchievementUnlock(): Promise<AchievementUnlock | null> {
    if (getFeatureSource('achievements') === 'mock') {
        return withLatency(seededAchievementUnlock());
    }
    return Promise.reject(new Error(NO_API));
}
