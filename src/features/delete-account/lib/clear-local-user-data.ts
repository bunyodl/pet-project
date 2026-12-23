import AsyncStorage from '@react-native-async-storage/async-storage';
import type { QueryClient } from '@tanstack/react-query';
import * as Notifications from 'expo-notifications';

import { clearAchievementPins } from '@/shared/api/mock/achievements/achievement-pins-store';
import type { EventReminder } from '@/shared/api/mock/event-reminders/event-reminder';
import { clearNotificationSettings } from '@/shared/api/mock/notification-settings/notification-settings-store';
import { clearAfterFightCards } from '@/shared/api/mock/round-scoring/after-fight-card-store';
import { clearRoundCards } from '@/shared/api/mock/round-scoring/round-scoring-store';
import { forgetTrust } from '@/shared/api/mock/sign-in-code/trusted-devices';
import { deleteBackupCodes } from '@/shared/api/mock/two-factor/backup-codes-storage';
import { getFeatureSource } from '@/shared/config/feature-flags/get-feature-source';
import type { FeatureName } from '@/shared/config/feature-flags/registry';
import { reportError } from '@/shared/lib/error-reporter';
import { queryCacheStorage } from '@/shared/lib/offline/storage';
import type { SessionUser } from '@/shared/lib/session/auth-types';
import { clearDeviceHistory } from '@/shared/lib/session/device-history';

const FAVOURITES_KEY = 'greyball.favourites';

const USER_KEYS_IN_QUERY_CACHE_STORAGE = [
    (userId: string) => `greyball.follow.${userId}`,
    (userId: string) => `greyball.prediction-settings.${userId}`,
    (userId: string) => `greyball.two-factor.status.${userId}`,
    (userId: string) => `greyball.profile-extras.${userId}`,
    (userId: string) => `greyball.saved-events.${userId}`,
    (userId: string) => `greyball.last-seen-level.${userId}`,
];

const remindersKey = (userId: string) => `greyball.event-reminders.${userId}`;

async function cancelUserReminders(userId: string): Promise<void> {
    const raw = await queryCacheStorage.getItem(remindersKey(userId));
    const reminders: Record<string, EventReminder> = raw === null ? {} : JSON.parse(raw);
    await Promise.all(
        Object.values(reminders).map(({ notificationId }) =>
            Notifications.cancelScheduledNotificationAsync(notificationId).catch(error =>
                reportError(error, { source: 'delete-account' }),
            ),
        ),
    );
    await queryCacheStorage.removeItem(remindersKey(userId));
}

function whenMock(feature: FeatureName, clear: () => Promise<void>): Promise<void> {
    return getFeatureSource(feature) === 'mock' ? clear() : Promise.resolve();
}

type DeletedUser = Pick<SessionUser, 'id' | 'email' | 'username'>;

export async function clearLocalUserData(
    { id: userId, email, username }: DeletedUser,
    queryClient: QueryClient,
): Promise<void> {
    await Promise.all([
        whenMock('pushNotifications', () => clearNotificationSettings(userId)),
        whenMock('achievements', () => clearAchievementPins(userId)),
        whenMock('roundScoringLive', () => clearRoundCards(userId)),
        whenMock('roundScoringAfterFight', () => clearAfterFightCards(userId)),
        cancelUserReminders(userId),
        whenMock('twoFactor', () => deleteBackupCodes(userId)),
        whenMock('signInCode', () => forgetTrust(email)),
        ...(username ? [whenMock('signInCode', () => forgetTrust(username))] : []),
        AsyncStorage.removeItem(FAVOURITES_KEY),
        clearDeviceHistory(queryClient),
        ...USER_KEYS_IN_QUERY_CACHE_STORAGE.map(key => queryCacheStorage.removeItem(key(userId))),
    ]);
}
