import AsyncStorage from '@react-native-async-storage/async-storage';
import Constants, { ExecutionEnvironment } from 'expo-constants';
import type { MMKV } from 'react-native-mmkv';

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

// Expo Go has no MMKV native code: there the cache lives in AsyncStorage, and MMKV is required lazily.
// Not encrypted: the session cookie is in secure storage, nothing secret goes here.
function createQueryCacheStorage(): StringStorage {
    if (Constants.executionEnvironment === ExecutionEnvironment.StoreClient) {
        return AsyncStorage;
    }
    const { createMMKV } =
        require('react-native-mmkv') as typeof import('react-native-mmkv');
    return fromMMKV(createMMKV({ id: 'greyball-query-cache' }));
}

export const queryCacheStorage = createQueryCacheStorage();
