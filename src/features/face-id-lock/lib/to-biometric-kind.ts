import type { BiometricKind } from '@/features/face-id-lock/types/biometric-kind.type';

export function toBiometricKind(
    os: string,
    fingerprintOnly: boolean,
): BiometricKind {
    if (os === 'ios') {
        return 'faceId';
    }
    return fingerprintOnly ? 'fingerprint' : 'biometrics';
}
