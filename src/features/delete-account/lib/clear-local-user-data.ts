import AsyncStorage from '@react-native-async-storage/async-storage';

import { clearAchievementPins } from '@/shared/api/mock/achievements/achievement-pins-store';
import { clearNotificationSettings } from '@/shared/api/mock/notification-settings/notification-settings-store';
import { clearRoundCards } from '@/shared/api/mock/round-scoring/round-scoring-store';
import { forgetTrust } from '@/shared/api/mock/sign-in-code/trusted-devices';
import { deleteBackupCodes } from '@/shared/api/mock/two-factor/backup-codes-storage';
import { queryCacheStorage } from '@/shared/lib/offline/storage';
import type { SessionUser } from '@/shared/lib/session/auth-types';

const FAVOURITES_KEY = 'greyball.favourites';

const USER_KEYS_IN_QUERY_CACHE_STORAGE = [
    (userId: string) => `greyball.follow.${userId}`,
    (userId: string) => `greyball.prediction-settings.${userId}`,
    (userId: string) => `greyball.two-factor.status.${userId}`,
    (userId: string) => `greyball.profile-extras.${userId}`,
];

type DeletedUser = Pick<SessionUser, 'id' | 'email' | 'username'>;

export async function clearLocalUserData({
    id: userId,
    email,
    username,
}: DeletedUser): Promise<void> {
    await Promise.all([
        clearNotificationSettings(userId),
        clearAchievementPins(userId),
        clearRoundCards(userId),
        deleteBackupCodes(userId),
        forgetTrust(email),
        ...(username ? [forgetTrust(username)] : []),
        AsyncStorage.removeItem(FAVOURITES_KEY),
        ...USER_KEYS_IN_QUERY_CACHE_STORAGE.map(key =>
            queryCacheStorage.removeItem(key(userId)),
        ),
    ]);
}
