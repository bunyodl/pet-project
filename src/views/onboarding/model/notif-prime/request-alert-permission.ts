import { openSettings } from 'expo-linking';
import * as Notifications from 'expo-notifications';

import { reportError } from '@/shared/lib/error-reporter';

export async function requestAlertPermission(): Promise<boolean> {
    try {
        const current = await Notifications.getPermissionsAsync();
        if (current.granted) {
            return true;
        }
        if (!current.canAskAgain) {
            await openSettings();
            return false;
        }
        const { granted } = await Notifications.requestPermissionsAsync();
        return granted;
    } catch (error) {
        reportError(error);
        return false;
    }
}
