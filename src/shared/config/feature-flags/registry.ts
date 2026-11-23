import type { FeatureSources } from '@/shared/config/feature-flags/feature-source';

const REAL_API: FeatureSources = {
    development: 'api',
    preview: 'api',
    production: 'api',
};

// No API exists yet: demo data in the Dev app, hidden in Stage and Production.
const MOCK_IN_DEV: FeatureSources = {
    development: 'mock',
    preview: 'off',
    production: 'off',
};

const OFF: FeatureSources = {
    development: 'off',
    preview: 'off',
    production: 'off',
};

export const featureFlags = {
    events: REAL_API,
    eventDetails: REAL_API,
    fighters: REAL_API,
    organizations: REAL_API,
    search: REAL_API,
    explore: REAL_API,
    profile: REAL_API,
    profileSettings: REAL_API,
    signIn: REAL_API,
    signUp: REAL_API,
    forgotPassword: REAL_API,
    predictions: REAL_API,
    onboarding: REAL_API,
    roundScoring: MOCK_IN_DEV,
    fansVsJudges: MOCK_IN_DEV,
    penalties: OFF,
    seasonLeaderboard: MOCK_IN_DEV,
    rankings: MOCK_IN_DEV,
    achievements: MOCK_IN_DEV,
    follow: MOCK_IN_DEV,
    saved: MOCK_IN_DEV,
    pushNotifications: MOCK_IN_DEV,
    twoFactor: MOCK_IN_DEV,
    signInCode: MOCK_IN_DEV,
    wrapped: MOCK_IN_DEV,
    shareCards: MOCK_IN_DEV,
    googleSignIn: OFF,
    appleSignIn: OFF,
    personalize: MOCK_IN_DEV,
    notificationsFeed: MOCK_IN_DEV,
    sharedTransitions: OFF,
};

export type FeatureName = keyof typeof featureFlags;
