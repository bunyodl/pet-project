import { createMMKV, type MMKV } from 'react-native-mmkv';

// Neither store is encrypted: nothing secret goes in (the session cookie is
// in secure storage).
export const appStorage = createMMKV({ id: 'greyball-app' });
export const queryCacheStorage = createMMKV({ id: 'greyball-query-cache' });

export function toStringStorage(mmkv: MMKV) {
    return {
        getItem: (key: string): string | null => mmkv.getString(key) ?? null,
        setItem: (key: string, value: string): void => {
            mmkv.set(key, value);
        },
        removeItem: (key: string): void => {
            mmkv.remove(key);
        },
    };
}
