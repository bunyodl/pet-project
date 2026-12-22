import {
    AppleAuthenticationScope,
    isAvailableAsync,
    signInAsync,
} from 'expo-apple-authentication';

import type { AppleCredential } from '../types/apple-credential.type';

const CANCELLED_CODE = 'ERR_REQUEST_CANCELED';

function isCancelled(error: unknown): boolean {
    return (
        typeof error === 'object' &&
        error !== null &&
        'code' in error &&
        error.code === CANCELLED_CODE
    );
}

export function isAppleAvailable(): Promise<boolean> {
    return isAvailableAsync();
}

export async function requestAppleCredential(): Promise<
    AppleCredential | 'cancelled'
> {
    try {
        const { identityToken, fullName, email } = await signInAsync({
            requestedScopes: [
                AppleAuthenticationScope.FULL_NAME,
                AppleAuthenticationScope.EMAIL,
            ],
        });
        return {
            identityToken,
            givenName: fullName?.givenName ?? null,
            familyName: fullName?.familyName ?? null,
            email,
        };
    } catch (error) {
        if (isCancelled(error)) {
            return 'cancelled';
        }
        throw error;
    }
}
