import * as Linking from 'expo-linking';

import { routes } from '@/shared/config/routes';
import { authPost } from '@/shared/lib/session/auth-request';

export function sendVerificationEmail(email: string) {
    return authPost<{ status: boolean }>('/send-verification-email', {
        email,
        callbackURL: Linking.createURL(routes.verifyEmail),
    });
}
