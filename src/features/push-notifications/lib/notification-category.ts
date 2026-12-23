import type { NotificationSettings } from '@/shared/api/mock/notification-settings/notification-settings';
import type { PredictionSettings } from '@/shared/api/mock/prediction-settings/prediction-settings';

type NotificationSwitch =
    | 'eventReminders'
    | 'mainCardStarting'
    | 'fightResults'
    | 'newBouts'
    | 'cardChanges';

type PredictionSwitch =
    | 'picksAreLive'
    | 'picksLockSoon'
    | 'myResults'
    | 'achievements'
    | 'leaderboardMoves';

const NOTIFICATION_SWITCH_BY_TYPE: Record<string, NotificationSwitch> = {
    eventReminder: 'eventReminders',
    mainCardStarting: 'mainCardStarting',
    fightResult: 'fightResults',
    newBout: 'newBouts',
    cardChange: 'cardChanges',
};

const PREDICTION_SWITCH_BY_TYPE: Record<string, PredictionSwitch> = {
    picksLive: 'picksAreLive',
    picksLockSoon: 'picksLockSoon',
    myResults: 'myResults',
    achievementUnlocked: 'achievements',
    leaderboardMovement: 'leaderboardMoves',
};

function typeOf(data: unknown): string | null {
    if (typeof data !== 'object' || data === null || !('type' in data)) {
        return null;
    }
    return typeof data.type === 'string' ? data.type : null;
}

export function isAllowedBySettings(
    data: unknown,
    settings: NotificationSettings,
    predictionSettings: PredictionSettings,
): boolean {
    if (!settings.push) {
        return false;
    }
    const type = typeOf(data);
    if (type === null) {
        return true;
    }
    const notificationSwitch = NOTIFICATION_SWITCH_BY_TYPE[type];
    if (notificationSwitch) {
        return settings[notificationSwitch];
    }
    const predictionSwitch = PREDICTION_SWITCH_BY_TYPE[type];
    return predictionSwitch ? predictionSettings[predictionSwitch] : true;
}
