import AsyncStorage from '@react-native-async-storage/async-storage';

import { clearAchievementPins } from '@/shared/api/mock/achievements/achievement-pins-store';
import { clearNotificationSettings } from '@/shared/api/mock/notification-settings/notification-settings-store';
import { clearRoundCards } from '@/shared/api/mock/round-scoring/round-scoring-store';

const FAVOURITES_KEY = 'greyball.favourites';

export async function clearLocalUserData(userId: string): Promise<void> {
    await Promise.all([
        clearNotificationSettings(userId),
        clearAchievementPins(userId),
        clearRoundCards(userId),
        AsyncStorage.removeItem(FAVOURITES_KEY),
    ]);
}
