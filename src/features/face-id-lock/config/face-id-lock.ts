import type { LocalAuthenticationOptions } from 'expo-local-authentication';

import type { LockFailure } from '@/features/face-id-lock/types/lock-failure.type';

import { env } from '@/shared/config/env';

export const LOCK_AFTER_BACKGROUND_MS = 30_000;

export const FACE_ID_STORAGE_ID = 'greyball-face-id-lock';
export const FACE_ID_ENABLED_KEY = 'enabled';
export const LOCAL_AUTHENTICATION_MODULE = 'ExpoLocalAuthentication';
export const NATIVE_MODULE_MISSING = 'native_module_missing';
export const SHOW_ERROR_CODE = __DEV__ || env.EXPO_PUBLIC_APP_VARIANT === 'development';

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
    not_enrolled: 'not-enrolled',
    passcode_not_set: 'no-passcode',
    missing_usage_description: 'old-build',
    [NATIVE_MODULE_MISSING]: 'old-build',
    not_available: 'unavailable',
};
