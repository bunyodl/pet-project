import { requireOptionalNativeModule } from 'expo';

import { LOCAL_AUTHENTICATION_MODULE } from '@/features/face-id-lock/config/face-id-lock';

type LocalAuthentication = typeof import('expo-local-authentication');

function loadLocalAuthentication(): LocalAuthentication | null {
    if (!requireOptionalNativeModule(LOCAL_AUTHENTICATION_MODULE)) {
        return null;
    }
    return require('expo-local-authentication') as LocalAuthentication;
}

export const localAuthentication = loadLocalAuthentication();
