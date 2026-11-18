import AsyncStorage from '@react-native-async-storage/async-storage';
import { focusManager, onlineManager } from '@tanstack/react-query';

import { __reset as resetSecureStore } from './mocks/expo-secure-store';
import { resetMockApi } from './mocks/mock-api';
import { __reset as resetMmkv } from './mocks/react-native-mmkv';

// Every test starts from the same state; no test file cleans these up.
afterEach(async () => {
    resetMockApi();
    resetSecureStore();
    resetMmkv();
    await AsyncStorage.clear();
    onlineManager.setOnline(true);
    focusManager.setFocused(undefined);
});
