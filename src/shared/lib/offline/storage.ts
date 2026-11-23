import AsyncStorage from '@react-native-async-storage/async-storage';
import Constants, { ExecutionEnvironment } from 'expo-constants';
import type { MMKV } from 'react-native-mmkv';

/** The string store the query cache persister writes to. */
export interface StringStorage {
    getItem(key: string): Promise<string | null>;
    setItem(key: string, value: string): Promise<void>;
    removeItem(key: string): Promise<void>;
}

function fromMMKV(mmkv: MMKV): StringStorage {
    return {
        getItem: async key => mmkv.getString(key) ?? null,
        setItem: async (key, value) => {
            mmkv.set(key, value);
        },
        removeItem: async key => {
            mmkv.remove(key);
        },
    };
}

/**
 * MMKV in every real build (and on web, where it uses localStorage). Expo Go
 * has no MMKV native code, so there the cache lives in AsyncStorage, which
 * Expo Go ships. MMKV is required lazily so Expo Go never loads it.
 * Not encrypted: nothing secret goes in (the session cookie is in secure
 * storage).
 */
function createQueryCacheStorage(): StringStorage {
    if (Constants.executionEnvironment === ExecutionEnvironment.StoreClient) {
        return AsyncStorage;
    }
    const { createMMKV } =
        require('react-native-mmkv') as typeof import('react-native-mmkv');
    return fromMMKV(createMMKV({ id: 'greyball-query-cache' }));
}

export const queryCacheStorage = createQueryCacheStorage();
