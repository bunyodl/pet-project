import * as SecureStore from 'expo-secure-store';

const KEY_PREFIX = 'greyball.two-factor.backup-codes.';
const inMemory = new Map<string, string>();

export async function readBackupCodes(userId: string): Promise<string[]> {
    const key = KEY_PREFIX + userId;
    const stored = (await SecureStore.isAvailableAsync())
        ? await SecureStore.getItemAsync(key)
        : (inMemory.get(key) ?? null);
    return stored === null ? [] : (JSON.parse(stored) as string[]);
}

export async function writeBackupCodes(
    userId: string,
    codes: string[],
): Promise<void> {
    const key = KEY_PREFIX + userId;
    const value = JSON.stringify(codes);
    if (await SecureStore.isAvailableAsync()) {
        await SecureStore.setItemAsync(key, value);
    } else {
        inMemory.set(key, value);
    }
}

export async function deleteBackupCodes(userId: string): Promise<void> {
    const key = KEY_PREFIX + userId;
    if (await SecureStore.isAvailableAsync()) {
        await SecureStore.deleteItemAsync(key);
    } else {
        inMemory.delete(key);
    }
}
