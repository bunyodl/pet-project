import type { LockFailure } from '@/features/face-id-lock/types/lock-failure.type';

export const LOCK_FAILURE_COPY: Record<LockFailure, string> = {
    cancelled: 'Unlock was cancelled. Tap Unlock Greyball to try again.',
    failed: 'That did not work. Tap Unlock Greyball to try again.',
    lockout: 'Too many tries. Unlock your phone, then try again.',
    'not-enrolled':
        'No biometrics are set up on this phone. Set them up in Settings, then try again.',
    'no-passcode': 'This phone has no passcode. Turn one on in Settings, then try again.',
    'old-build': "This build of Greyball can't unlock with Face ID. Install the latest build.",
    unavailable:
        'This phone has no passcode or biometrics on. Turn one on in Settings, then try again.',
    error: "That didn't go through. Tap Unlock Greyball to try again.",
};

export const SWITCH_FAILURE_COPY: Record<Exclude<LockFailure, 'not-enrolled'>, string> = {
    cancelled: 'Cancelled. Nothing changed.',
    failed: 'Not recognised. Nothing changed.',
    lockout: 'Too many tries. Unlock your phone, then try again.',
    'no-passcode': 'Turn on a passcode in iPhone Settings first',
    'old-build': "This build of Greyball can't use Face ID yet. Install the latest build.",
    unavailable: 'Not available to Greyball on this phone. Check your phone Settings.',
    error: "We couldn't confirm it's you. Try again.",
};
