import type { PredictionSettings } from '@/shared/api/mock/prediction-settings/prediction-settings';

export const defaultPredictionSettings: PredictionSettings = {
    picksAreLive: true,
    picksLockSoon: true,
    myResults: true,
    achievements: true,
    leaderboardMoves: false,
    blindPick: false,
    confirmBeforeSubmitting: false,
    scoreBlind: false,
    showPicksPublicly: true,
    showOnLeaderboards: true,
    publicTrophyCase: true,
    sounds: true,
    vibration: true,
};
