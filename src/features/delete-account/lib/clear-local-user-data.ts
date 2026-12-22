import AsyncStorage from '@react-native-async-storage/async-storage';

import { clearAchievementPins } from '@/shared/api/mock/achievements/achievement-pins-store';
import { clearNotificationSettings } from '@/shared/api/mock/notification-settings/notification-settings-store';

const FAVOURITES_KEY = 'greyball.favourites';

export async function clearLocalUserData(userId: string): Promise<void> {
    await Promise.all([
        clearNotificationSettings(userId),
        clearAchievementPins(userId),
        AsyncStorage.removeItem(FAVOURITES_KEY),
    ]);
}
