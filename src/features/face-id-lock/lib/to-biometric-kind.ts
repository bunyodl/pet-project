import { AuthenticationType } from 'expo-local-authentication';

import type { BiometricKind } from '@/features/face-id-lock/types/biometric-kind.type';

export function toBiometricKind(
    os: string,
    types: readonly AuthenticationType[],
): BiometricKind {
    if (os === 'ios') return 'faceId';
    const fingerprintOnly =
        types.length === 1 && types[0] === AuthenticationType.FINGERPRINT;
    return fingerprintOnly ? 'fingerprint' : 'biometrics';
}
