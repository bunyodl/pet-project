import AsyncStorage from '@react-native-async-storage/async-storage';
import {
    focusManager,
    onlineManager,
    timeoutManager,
} from '@tanstack/react-query';

import { __reset as resetClipboard } from './mocks/expo-clipboard';
import { __reset as resetNotifications } from './mocks/expo-notifications';
import { __reset as resetSecureStore } from './mocks/expo-secure-store';
import { resetMockApi } from './mocks/mock-api';
import { __reset as resetMmkv } from './mocks/react-native-mmkv';

// TanStack's cache timers (7-day query collection, mutation collection,
// refetch intervals) would keep a Jest worker alive after its tests end.
// Unref'd timers still fire while tests run but never hold the process open.
timeoutManager.setTimeoutProvider({
    setTimeout: (callback, delay) => setTimeout(callback, delay).unref(),
    clearTimeout: id => clearTimeout(id),
    setInterval: (callback, delay) => setInterval(callback, delay).unref(),
    clearInterval: id => clearInterval(id),
});

// Every test starts from the same state; no test file cleans these up.
afterEach(async () => {
    resetMockApi();
    resetSecureStore();
    resetClipboard();
    resetNotifications();
    resetMmkv();
    await AsyncStorage.clear();
    onlineManager.setOnline(true);
    focusManager.setFocused(undefined);
});
