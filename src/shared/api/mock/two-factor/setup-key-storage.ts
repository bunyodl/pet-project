import {
    deleteSecureItem,
    readSecureItem,
    writeSecureItem,
} from '@/shared/api/mock/two-factor/secure-item';

const PENDING_KEY = 'greyball.two-factor.setup-key.pending';
const KEY_PREFIX = 'greyball.two-factor.setup-key.';

export function readPendingSetupKey(): Promise<string | null> {
    return readSecureItem(PENDING_KEY);
}

export function writePendingSetupKey(key: string): Promise<void> {
    return writeSecureItem(PENDING_KEY, key);
}

export function deletePendingSetupKey(): Promise<void> {
    return deleteSecureItem(PENDING_KEY);
}

export function readSetupKey(userId: string): Promise<string | null> {
    return readSecureItem(KEY_PREFIX + userId);
}

export function writeSetupKey(userId: string, key: string): Promise<void> {
    return writeSecureItem(KEY_PREFIX + userId, key);
}

export function deleteSetupKey(userId: string): Promise<void> {
    return deleteSecureItem(KEY_PREFIX + userId);
}
