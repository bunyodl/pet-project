import type { TwoFactorStatus } from '@/shared/api/mock/two-factor/two-factor';
import { queryCacheStorage } from '@/shared/lib/offline/storage';

const KEY_PREFIX = 'greyball.two-factor.status.';

export const STATUS_OFF: TwoFactorStatus = {
    enabled: false,
    enrolledAt: null,
    method: null,
    deviceName: null,
    codesLeft: 0,
    trustedDevices: [],
};

function isStoredStatus(value: unknown): value is Partial<TwoFactorStatus> {
    return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export async function readStatus(userId: string): Promise<TwoFactorStatus> {
    const stored = await queryCacheStorage.getItem(KEY_PREFIX + userId);
    const parsed: unknown = stored === null ? null : JSON.parse(stored);
    return isStoredStatus(parsed) ? { ...STATUS_OFF, ...parsed } : STATUS_OFF;
}

export async function writeStatus(userId: string, status: TwoFactorStatus): Promise<void> {
    await queryCacheStorage.setItem(KEY_PREFIX + userId, JSON.stringify(status));
}
