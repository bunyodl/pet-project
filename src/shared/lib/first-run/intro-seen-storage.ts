import AsyncStorage from '@react-native-async-storage/async-storage';

import { reportError } from '@/shared/lib/error-reporter';

const INTRO_SEEN_KEY = 'greyball.intro-seen';
const SEEN_WHEN_UNREADABLE = true;

export async function readIntroSeen(): Promise<boolean> {
    try {
        return (await AsyncStorage.getItem(INTRO_SEEN_KEY)) === '1';
    } catch (error) {
        reportError(error);
        return SEEN_WHEN_UNREADABLE;
    }
}

export async function markIntroSeen(): Promise<void> {
    try {
        await AsyncStorage.setItem(INTRO_SEEN_KEY, '1');
    } catch (error) {
        reportError(error);
    }
}
