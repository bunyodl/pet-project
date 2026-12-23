import type { LocalAuthenticationOptions } from 'expo-local-authentication';

import type { LockFailure } from '@/features/face-id-lock/types/lock-failure.type';

export const LOCK_AFTER_BACKGROUND_MS = 30_000;

export const FACE_ID_STORAGE_ID = 'greyball-face-id-lock';
export const FACE_ID_ENABLED_KEY = 'enabled';
export const LOCAL_AUTHENTICATION_MODULE = 'ExpoLocalAuthentication';

export const LOCKED_TITLE = 'Greyball is locked';
export const UNLOCK_LABEL = 'Unlock Greyball';

export const UNLOCK_OPTIONS: LocalAuthenticationOptions = {
    promptMessage: 'Unlock Greyball',
};

export const BIOMETRICS_ONLY_ENABLE_OPTIONS: LocalAuthenticationOptions = {
    promptMessage: 'Turn on the Greyball lock',
    disableDeviceFallback: true,
    fallbackLabel: '',
};

export const DISABLE_OPTIONS: LocalAuthenticationOptions = {
    promptMessage: 'Turn off the Greyball lock',
};

export const FAILURE_BY_ERROR: Record<string, LockFailure> = {
    user_cancel: 'cancelled',
    system_cancel: 'cancelled',
    app_cancel: 'cancelled',
    user_fallback: 'cancelled',
    authentication_failed: 'failed',
    lockout: 'lockout',
    not_enrolled: 'unavailable',
    not_available: 'unavailable',
    passcode_not_set: 'unavailable',
    missing_usage_description: 'unavailable',
};
