import { getAuthErrorMessage } from '@/shared/lib/session/auth-errors';
import { authPost } from '@/shared/lib/session/auth-request';
import type { AuthClientError, CallOptions, SessionUser } from '@/shared/lib/session/auth-types';

import {
    APPLE_FAILED_MESSAGE,
    APPLE_UNAVAILABLE_MESSAGE,
    PROVIDER_NOT_FOUND_CODE,
} from '../config/apple-messages';
import { toAppleSignInBody } from '../lib/apple-credential';
import type { AppleCredential } from '../types/apple-credential.type';

interface AppleSignInData {
    user?: SessionUser;
    redirect: boolean;
}

function toErrorMessage(error: AuthClientError): string {
    return error.code === PROVIDER_NOT_FOUND_CODE
        ? APPLE_UNAVAILABLE_MESSAGE
        : getAuthErrorMessage(error, APPLE_FAILED_MESSAGE);
}

export async function signInWithApple(
    credential: AppleCredential,
    options?: CallOptions,
): Promise<SessionUser> {
    const token = credential.identityToken;
    if (!token) {
        throw new Error(APPLE_FAILED_MESSAGE);
    }

    const result = await authPost<AppleSignInData>(
        '/sign-in/social',
        toAppleSignInBody(token, credential),
        options,
    ).catch(() => {
        throw new Error(APPLE_FAILED_MESSAGE);
    });
    if (result.error) {
        throw new Error(toErrorMessage(result.error));
    }
    if (!result.data.user) {
        throw new Error(APPLE_FAILED_MESSAGE);
    }
    return result.data.user;
}
