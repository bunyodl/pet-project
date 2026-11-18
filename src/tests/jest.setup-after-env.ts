import { focusManager, onlineManager } from '@tanstack/react-query';

import { __reset as resetSecureStore } from './mocks/expo-secure-store';
import { resetMockApi } from './mocks/mock-api';
import { __reset as resetMmkv } from './mocks/react-native-mmkv';

// Every test starts from the same state; no test file cleans these up.
afterEach(() => {
    resetMockApi();
    resetSecureStore();
    resetMmkv();
    onlineManager.setOnline(true);
    focusManager.setFocused(undefined);
});
