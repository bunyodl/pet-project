import * as Linking from 'expo-linking';
import { Platform } from 'react-native';

const IOS_MAIL_URL = 'message://';
const BLANK_MAILTO_URL = 'mailto:';

async function tryOpen(url: string): Promise<boolean> {
    try {
        await Linking.openURL(url);
        return true;
    } catch {
        return false;
    }
}

export async function openMailApp(): Promise<boolean> {
    if (Platform.OS === 'ios' && (await tryOpen(IOS_MAIL_URL))) {
        return true;
    }
    return tryOpen(BLANK_MAILTO_URL);
}
