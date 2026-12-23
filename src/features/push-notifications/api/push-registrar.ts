import Constants from 'expo-constants';
import { Platform } from 'react-native';

import { expoNotificationsPort } from '@/features/push-notifications/api/expo-notifications-port';
import {
    clearPushDevice,
    readPushDevice,
    writePushDevice,
} from '@/features/push-notifications/model/push-device-storage';
import type {
    NotificationsPort,
    PushDevice,
    PushRegistrar,
    PushTokenKind,
} from '@/features/push-notifications/types/push-notifications.type';

import { getFeatureSource } from '@/shared/config/feature-flags/get-feature-source';
import { reportError } from '@/shared/lib/error-reporter';

export const noopPushRegistrar: PushRegistrar = {
    register: async () => null,
    unregister: async () => {},
};

let registrar: PushRegistrar = noopPushRegistrar;

export function setPushRegistrar(next: PushRegistrar): void {
    registrar = next;
}

function describeDevice(
    pushToken: string,
    tokenKind: PushTokenKind,
    deviceId: string | undefined,
): PushDevice {
    const { locale, timeZone } = Intl.DateTimeFormat().resolvedOptions();
    return {
        ...(deviceId ? { deviceId } : {}),
        platform: Platform.OS === 'ios' ? 'ios' : 'android',
        pushToken,
        tokenKind,
        locale,
        timeZone,
        appVersion: Constants.expoConfig?.version ?? '',
    };
}

async function register(port: NotificationsPort, userId: string | null): Promise<void> {
    let stored = await readPushDevice();
    const signedOut = stored !== null && stored.userId !== null && !userId;
    const permission = await port.getPermission();
    if (stored && (signedOut || permission !== 'granted')) {
        await registrar.unregister({ deviceId: stored.deviceId });
        await clearPushDevice();
        stored = null;
    }
    if (permission !== 'granted') {
        return;
    }
    const token = await port.getDevicePushToken();
    if (!token.ok) {
        return;
    }
    const registered = await registrar.register(
        describeDevice(token.token, token.kind, stored?.deviceId),
    );
    if (registered) {
        await writePushDevice({ deviceId: registered.deviceId, userId });
    }
}

export async function syncPushRegistration(
    userId: string | null,
    port: NotificationsPort = expoNotificationsPort,
): Promise<void> {
    if (getFeatureSource('pushNotifications') !== 'api') {
        return;
    }
    try {
        await register(port, userId);
    } catch (error) {
        reportError(error);
    }
}
