import * as Linking from 'expo-linking';
import { Platform } from 'react-native';

import { showToast } from '@/shared/ui/show-toast';

const IOS_MAIL_URL = 'message://';
const BLANK_MAILTO_URL = 'mailto:';
const NO_MAIL_APP_MESSAGE =
    'Couldn’t open a mail app. Check your inbox in the app you use for email.';

function opens(url: string): Promise<boolean> {
    return Linking.openURL(url).then(
        () => true,
        () => false,
    );
}

export async function openMailApp(): Promise<boolean> {
    const opened =
        (Platform.OS === 'ios' && (await opens(IOS_MAIL_URL))) || (await opens(BLANK_MAILTO_URL));
    if (!opened) {
        showToast({ message: NO_MAIL_APP_MESSAGE, tone: 'loss' });
    }
    return opened;
}
