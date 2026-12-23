import * as SecureStore from 'expo-secure-store';

const THIS_DEVICE_ONLY: SecureStore.SecureStoreOptions = {
    keychainAccessible: SecureStore.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
};
const inMemory = new Map<string, string>();

export async function readSecureItem(key: string): Promise<string | null> {
    return (await SecureStore.isAvailableAsync())
        ? SecureStore.getItemAsync(key, THIS_DEVICE_ONLY)
        : (inMemory.get(key) ?? null);
}

export async function writeSecureItem(key: string, value: string): Promise<void> {
    if (await SecureStore.isAvailableAsync()) {
        await SecureStore.setItemAsync(key, value, THIS_DEVICE_ONLY);
    } else {
        inMemory.set(key, value);
    }
}

export async function deleteSecureItem(key: string): Promise<void> {
    if (await SecureStore.isAvailableAsync()) {
        await SecureStore.deleteItemAsync(key, THIS_DEVICE_ONLY);
    } else {
        inMemory.delete(key);
    }
}
