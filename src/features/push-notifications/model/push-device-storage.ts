import { queryCacheStorage } from '@/shared/lib/offline/storage';

const STORAGE_KEY = 'greyball.push-device';

export interface StoredPushDevice {
    deviceId: string;
    userId: string | null;
}

function isStoredPushDevice(value: unknown): value is StoredPushDevice {
    return (
        typeof value === 'object' &&
        value !== null &&
        'deviceId' in value &&
        typeof value.deviceId === 'string'
    );
}

export async function readPushDevice(): Promise<StoredPushDevice | null> {
    const raw = await queryCacheStorage.getItem(STORAGE_KEY);
    const stored: unknown = raw === null ? null : JSON.parse(raw);
    return isStoredPushDevice(stored) ? stored : null;
}

export function writePushDevice(device: StoredPushDevice): Promise<void> {
    return queryCacheStorage.setItem(STORAGE_KEY, JSON.stringify(device));
}

export function clearPushDevice(): Promise<void> {
    return queryCacheStorage.removeItem(STORAGE_KEY);
}
