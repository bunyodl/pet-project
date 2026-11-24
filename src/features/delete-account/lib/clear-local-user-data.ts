import AsyncStorage from '@react-native-async-storage/async-storage';

import { clearNotificationSettings } from '@/shared/api/mock/notification-settings/notification-settings-store';

const FAVOURITES_KEY = 'greyball.favourites';

export async function clearLocalUserData(userId: string): Promise<void> {
    await Promise.all([
        clearNotificationSettings(userId),
        AsyncStorage.removeItem(FAVOURITES_KEY),
    ]);
}
