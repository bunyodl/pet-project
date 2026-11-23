import * as Notifications from 'expo-notifications';

import { reportError } from '@/shared/lib/error-reporter';

export async function requestAlertPermission(): Promise<boolean> {
    try {
        const { granted } = await Notifications.requestPermissionsAsync();
        return granted;
    } catch (error) {
        reportError(error);
        return false;
    }
}
