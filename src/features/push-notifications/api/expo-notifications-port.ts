import Constants, { ExecutionEnvironment } from 'expo-constants';
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

import type {
    NotificationsPort,
    PushMessage,
    PushPermission,
    PushTokenKind,
    PushTokenResult,
} from '@/features/push-notifications/types/push-notifications.type';

import { reportError } from '@/shared/lib/error-reporter';

const IS_WEB = Platform.OS === 'web';
const IS_EXPO_GO = Constants.executionEnvironment === ExecutionEnvironment.StoreClient;

const WEB_REASON = 'Push tokens exist only in the iOS and Android apps.';
const EXPO_GO_REASON =
    'Expo Go cannot register for remote push: use a development build. Local notifications still work.';

const noop = () => {};

function toMessage(notification: Notifications.Notification): PushMessage {
    const { identifier, content } = notification.request;
    return {
        id: identifier,
        title: content.title,
        body: content.body,
        data: content.data,
    };
}

function isTap(response: Notifications.NotificationResponse): boolean {
    return response.actionIdentifier === Notifications.DEFAULT_ACTION_IDENTIFIER;
}

function easProjectId(): string | undefined {
    const fromConfig: unknown = Constants.expoConfig?.extra?.eas?.projectId;
    if (typeof fromConfig === 'string' && fromConfig !== '') {
        return fromConfig;
    }
    return Constants.easConfig?.projectId ?? undefined;
}

async function getPermission(): Promise<PushPermission> {
    try {
        const { granted, canAskAgain } = await Notifications.getPermissionsAsync();
        if (granted) {
            return 'granted';
        }
        return canAskAgain ? 'undetermined' : 'denied';
    } catch (error) {
        reportError(error);
        return 'undetermined';
    }
}

async function requestToken(kind: PushTokenKind): Promise<string> {
    if (kind === 'device') {
        return String((await Notifications.getDevicePushTokenAsync()).data);
    }
    const projectId = easProjectId();
    const token = await Notifications.getExpoPushTokenAsync(projectId ? { projectId } : undefined);
    return token.data;
}

async function getDevicePushToken(kind: PushTokenKind = 'expo'): Promise<PushTokenResult> {
    if (IS_WEB) {
        return { ok: false, reason: WEB_REASON };
    }
    if (IS_EXPO_GO) {
        return { ok: false, reason: EXPO_GO_REASON };
    }
    try {
        return { ok: true, kind, token: await requestToken(kind) };
    } catch (error) {
        reportError(error);
        const reason = error instanceof Error ? error.message : String(error);
        return { ok: false, reason };
    }
}

export const expoNotificationsPort: NotificationsPort = {
    getPermission,
    getDevicePushToken,
    addReceivedListener: listener => {
        if (IS_WEB) {
            return noop;
        }
        const subscription = Notifications.addNotificationReceivedListener(notification =>
            listener(toMessage(notification)),
        );
        return () => subscription.remove();
    },
    addResponseListener: listener => {
        if (IS_WEB) {
            return noop;
        }
        const subscription = Notifications.addNotificationResponseReceivedListener(response => {
            if (isTap(response)) {
                listener(toMessage(response.notification));
            }
        });
        return () => subscription.remove();
    },
    getLastResponse: () => {
        if (IS_WEB) {
            return null;
        }
        try {
            const response = Notifications.getLastNotificationResponse();
            return response && isTap(response) ? toMessage(response.notification) : null;
        } catch (error) {
            reportError(error);
            return null;
        }
    },
    scheduleLocal: ({ title, body, data, seconds }) =>
        Notifications.scheduleNotificationAsync({
            content: { title, body, data },
            trigger: {
                type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
                seconds,
            },
        }),
};
