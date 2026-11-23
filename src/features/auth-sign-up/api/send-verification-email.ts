import * as Linking from 'expo-linking';

import { routes } from '@/shared/config/routes';
import { authPost } from '@/shared/lib/session/auth-request';

export async function sendVerificationEmail(email: string) {
    return await authPost<{ status: boolean }>('/send-verification-email', {
        email,
        callbackURL: Linking.createURL(routes.verifyEmail),
    });
}
