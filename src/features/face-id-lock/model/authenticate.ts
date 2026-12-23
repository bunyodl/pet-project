import type { LocalAuthenticationOptions } from 'expo-local-authentication';

import { toLockFailure } from '@/features/face-id-lock/lib/to-lock-failure';
import type { LockFailure } from '@/features/face-id-lock/types/lock-failure.type';

import { reportError } from '@/shared/lib/error-reporter';

import { localAuthentication } from './local-authentication';

let systemPromptOpen = false;

export function isSystemPromptOpen(): boolean {
    return systemPromptOpen;
}

export async function authenticate(
    options: LocalAuthenticationOptions,
): Promise<LockFailure | null> {
    if (!localAuthentication) {
        return 'unavailable';
    }
    systemPromptOpen = true;
    try {
        const result = await localAuthentication.authenticateAsync(options);
        return result.success ? null : toLockFailure(result.error);
    } catch (error) {
        reportError(error);
        return 'error';
    } finally {
        systemPromptOpen = false;
    }
}
