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
    organizationRoster: MOCK_IN_DEV,
    search: REAL_API,
    explore: REAL_API,
    profile: REAL_API,
    profileSettings: REAL_API,
    signIn: REAL_API,
    signUp: REAL_API,
    forgotPassword: REAL_API,
    predictions: REAL_API,
    roundScoringLive: MOCK_IN_DEV,
    roundScoringAfterFight: MOCK_IN_DEV,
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
    eventReminders: MOCK_IN_DEV,
    predictionSettings: MOCK_IN_DEV,
    privacySettings: MOCK_IN_DEV,
    liveRounds: MOCK_IN_DEV,
    roundStats: MOCK_IN_DEV,
    accuracyLeaderboard: MOCK_IN_DEV,
    seasonAwards: MOCK_IN_DEV,
    trending: MOCK_IN_DEV,
    profileCityBio: MOCK_IN_DEV,
    profileAttended: MOCK_IN_DEV,
    faceId: REAL_API,
    recap: REAL_API,
    guestPrompt: REAL_API,
    securitySettings: REAL_API,
    accountDeletion: REAL_API,
    fightScreen: REAL_API,
    myPredictions: REAL_API,
    home: REAL_API,
    onboarding: REAL_API,
    crashReporting: OFF,
};

export type FeatureName = keyof typeof featureFlags;
