import AsyncStorage from '@react-native-async-storage/async-storage';

import { clearAchievementPins } from '@/shared/api/mock/achievements/achievement-pins-store';
import { clearNotificationSettings } from '@/shared/api/mock/notification-settings/notification-settings-store';
import { queryCacheStorage } from '@/shared/lib/offline/storage';

const FAVOURITES_KEY = 'greyball.favourites';

const USER_KEYS_IN_QUERY_CACHE_STORAGE = [
    (userId: string) => `greyball.follow.${userId}`,
    (userId: string) => `greyball.prediction-settings.${userId}`,
    (userId: string) => `greyball.two-factor.status.${userId}`,
    (userId: string) => `greyball.profile-extras.${userId}`,
];

export async function clearLocalUserData(userId: string): Promise<void> {
    await Promise.all([
        clearNotificationSettings(userId),
        clearAchievementPins(userId),
        AsyncStorage.removeItem(FAVOURITES_KEY),
        ...USER_KEYS_IN_QUERY_CACHE_STORAGE.map(key =>
            queryCacheStorage.removeItem(key(userId)),
        ),
    ]);
}
