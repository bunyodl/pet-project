import AsyncStorage from '@react-native-async-storage/async-storage';

import { reportError } from '@/shared/lib/error-reporter';

const NOTIF_PRIME_ASKED_KEY = 'greyball.notif-prime-asked';
const ASKED_WHEN_UNREADABLE = true;

export async function readNotifPrimeAsked(): Promise<boolean> {
    try {
        return (await AsyncStorage.getItem(NOTIF_PRIME_ASKED_KEY)) === '1';
    } catch (error) {
        reportError(error);
        return ASKED_WHEN_UNREADABLE;
    }
}

export async function markNotifPrimeAsked(): Promise<void> {
    try {
        await AsyncStorage.setItem(NOTIF_PRIME_ASKED_KEY, '1');
    } catch (error) {
        reportError(error);
    }
}
