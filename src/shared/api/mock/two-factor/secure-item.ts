import * as SecureStore from 'expo-secure-store';

const inMemory = new Map<string, string>();

export async function readSecureItem(key: string): Promise<string | null> {
    return (await SecureStore.isAvailableAsync())
        ? SecureStore.getItemAsync(key)
        : (inMemory.get(key) ?? null);
}

export async function writeSecureItem(key: string, value: string): Promise<void> {
    if (await SecureStore.isAvailableAsync()) {
        await SecureStore.setItemAsync(key, value);
    } else {
        inMemory.set(key, value);
    }
}

export async function deleteSecureItem(key: string): Promise<void> {
    if (await SecureStore.isAvailableAsync()) {
        await SecureStore.deleteItemAsync(key);
    } else {
        inMemory.delete(key);
    }
}
