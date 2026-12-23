import type { LocalAuthenticationOptions } from 'expo-local-authentication';

import { NATIVE_MODULE_MISSING } from '@/features/face-id-lock/config/face-id-lock';
import { toLockFailure } from '@/features/face-id-lock/lib/to-lock-failure';
import type { AuthFailure } from '@/features/face-id-lock/types/lock-failure.type';

import { reportError } from '@/shared/lib/error-reporter';

import { localAuthentication } from './local-authentication';

let systemPromptOpen = false;

export function isSystemPromptOpen(): boolean {
    return systemPromptOpen;
}

export async function authenticate(
    options: LocalAuthenticationOptions,
): Promise<AuthFailure | null> {
    if (!localAuthentication) {
        return toLockFailure(NATIVE_MODULE_MISSING);
    }
    systemPromptOpen = true;
    try {
        const result = await localAuthentication.authenticateAsync(options);
        return result.success ? null : toLockFailure(result.error);
    } catch (error) {
        reportError(error);
        return { failure: 'error', code: error instanceof Error ? error.message : String(error) };
    } finally {
        systemPromptOpen = false;
    }
}
