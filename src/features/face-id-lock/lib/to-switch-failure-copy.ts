import { BIOMETRIC_COPY } from '@/features/face-id-lock/config/biometric-copy';
import { SWITCH_FAILURE_COPY } from '@/features/face-id-lock/config/failure-copy';
import type { BiometricKind } from '@/features/face-id-lock/types/biometric-kind.type';
import type { LockFailure } from '@/features/face-id-lock/types/lock-failure.type';

export function toSwitchFailureCopy(failure: LockFailure, kind: BiometricKind): string {
    return failure === 'not-enrolled'
        ? BIOMETRIC_COPY[kind].enrolFirst
        : SWITCH_FAILURE_COPY[failure];
}
