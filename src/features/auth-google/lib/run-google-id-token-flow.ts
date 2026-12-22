import type { AuthResult } from '@/shared/lib/session/auth-types';

import {
    type GoogleFlow,
    getGoogleFallbackMessage,
    runGoogleAuthCall,
} from './google-auth-errors';
import { getGoogleIdTokenProvider } from './google-id-token';

export const GOOGLE_UNAVAILABLE_MESSAGE =
    "Sign in with Google isn't available yet.";

export async function runGoogleIdTokenFlow<T>(
    flow: Exclude<GoogleFlow, 'disconnect'>,
    send: (idToken: string) => Promise<AuthResult<T>>,
): Promise<T | 'cancelled'> {
    const provider = getGoogleIdTokenProvider();
    if (!provider) {
        throw new Error(GOOGLE_UNAVAILABLE_MESSAGE);
    }

    const idToken = await provider.getIdToken().catch(() => {
        throw new Error(getGoogleFallbackMessage(flow));
    });
    if (idToken === 'cancelled') {
        return 'cancelled';
    }
    return runGoogleAuthCall(flow, () => send(idToken));
}
