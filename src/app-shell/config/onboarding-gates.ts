import type { ScreenGate } from '@/shared/config/route-gates/screen-gate';

export const ONBOARDING_STEP_GATES: ScreenGate[] = [
    { flag: 'onboarding', screens: ['intro-1', 'intro-2', 'intro-3', 'welcome'] },
    { flag: 'personalize', screens: ['personalize'] },
    { flag: 'pushNotifications', screens: ['notif-prime'] },
];

export const ONBOARDING_EXIT_GATES: ScreenGate[] = [
    { flag: 'onboarding', screens: ONBOARDING_STEP_GATES.flatMap(({ screens }) => screens) },
    ...ONBOARDING_STEP_GATES,
];
