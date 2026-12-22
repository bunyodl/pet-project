import { queryCacheStorage } from '@/shared/lib/offline/storage';

const KEY_PREFIX = 'greyball.achievement-pins.';

function isIdList(value: unknown): value is string[] {
    return (
        Array.isArray(value) && value.every(item => typeof item === 'string')
    );
}

export async function readAchievementPins(scope: string): Promise<string[]> {
    const raw = await queryCacheStorage.getItem(KEY_PREFIX + scope);
    const stored: unknown = raw === null ? [] : JSON.parse(raw);
    return isIdList(stored) ? stored : [];
}

export function writeAchievementPins(
    scope: string,
    ids: string[],
): Promise<void> {
    return queryCacheStorage.setItem(KEY_PREFIX + scope, JSON.stringify(ids));
}

export function clearAchievementPins(scope: string): Promise<void> {
    return queryCacheStorage.removeItem(KEY_PREFIX + scope);
}
