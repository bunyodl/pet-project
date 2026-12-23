import Constants, { ExecutionEnvironment } from 'expo-constants';

import {
    FACE_ID_ENABLED_KEY,
    FACE_ID_STORAGE_ID,
} from '@/features/face-id-lock/config/face-id-lock';

interface BooleanStorage {
    getBoolean(key: string): boolean | undefined;
    set(key: string, value: boolean): void;
}

function untilAppClosesStorage(): BooleanStorage {
    const values = new Map<string, boolean>();
    return {
        getBoolean: key => values.get(key),
        set: (key, value) => {
            values.set(key, value);
        },
    };
}

function createSettingStorage(): BooleanStorage {
    const expoGoWithoutMmkv = Constants.executionEnvironment === ExecutionEnvironment.StoreClient;
    if (expoGoWithoutMmkv) {
        return untilAppClosesStorage();
    }
    const { createMMKV } = require('react-native-mmkv') as typeof import('react-native-mmkv');
    return createMMKV({ id: FACE_ID_STORAGE_ID });
}

const storage = createSettingStorage();

export function readFaceIdSetting(): boolean {
    return storage.getBoolean(FACE_ID_ENABLED_KEY) ?? false;
}

export function writeFaceIdSetting(enabled: boolean): void {
    storage.set(FACE_ID_ENABLED_KEY, enabled);
}
