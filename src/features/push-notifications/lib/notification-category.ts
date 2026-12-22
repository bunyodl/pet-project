import type { NotificationSettings } from '@/shared/api/mock/notification-settings/notification-settings';

type CategorySwitch =
    | 'eventReminders'
    | 'mainCardStarting'
    | 'fightResults'
    | 'newBouts'
    | 'cardChanges';

const SWITCH_BY_TYPE: Record<string, CategorySwitch> = {
    eventReminder: 'eventReminders',
    mainCardStarting: 'mainCardStarting',
    fightResult: 'fightResults',
    newBout: 'newBouts',
    cardChange: 'cardChanges',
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
): boolean {
    if (!settings.push) return false;
    const type = typeOf(data);
    const key = type === null ? undefined : SWITCH_BY_TYPE[type];
    return key === undefined || settings[key];
}
