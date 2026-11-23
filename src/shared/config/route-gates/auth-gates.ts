import type { ScreenGate } from './screen-gate';

export const AUTH_GATES: ScreenGate[] = [
    { flag: 'signIn', screens: ['sign-in'] },
    { flag: 'signUp', screens: ['sign-up', 'verify-email'] },
    {
        flag: 'forgotPassword',
        screens: ['forgot-password', 'reset-password', 'reset-password-done'],
    },
    { flag: 'signInCode', screens: ['sign-in-code'] },
];
