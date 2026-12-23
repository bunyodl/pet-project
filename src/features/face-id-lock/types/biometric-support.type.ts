import type { BiometricKind } from '@/features/face-id-lock/types/biometric-kind.type';

export type BiometricState = 'ready' | 'not-enrolled' | 'no-hardware';

export interface BiometricSupport {
    kind: BiometricKind;
    state: BiometricState;
}
