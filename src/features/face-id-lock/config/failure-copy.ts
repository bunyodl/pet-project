import type { LockFailure } from '@/features/face-id-lock/types/lock-failure.type';

export const LOCK_FAILURE_COPY: Record<LockFailure, string> = {
    cancelled: 'Unlock was cancelled. Tap Unlock Greyball to try again.',
    failed: 'That did not work. Tap Unlock Greyball to try again.',
    lockout: 'Too many tries. Unlock your phone, then try again.',
    unavailable:
        'This phone has no passcode or biometrics on. Turn one on in Settings, then try again.',
    error: 'Something went wrong. Tap Unlock Greyball to try again.',
};

export const SWITCH_FAILURE_COPY: Record<LockFailure, string> = {
    cancelled: 'Cancelled. Nothing changed.',
    failed: 'Not recognised. Nothing changed.',
    lockout: 'Too many tries. Unlock your phone, then try again.',
    unavailable: 'Not available to Greyball on this phone. Check your phone Settings.',
    error: 'Could not check. Try again.',
};
