import { describeRequest, setBaselineFetch } from './mocks/mock-api';

// Tests talk to the dev API unless a test sets another URL.
process.env.EXPO_PUBLIC_API_URL ??= 'https://dev.api.greyball.com/api/v1';
process.env.EXPO_PUBLIC_WEB_ORIGIN ??= 'https://www.dev.greyball.com';
process.env.EXPO_PUBLIC_APP_VARIANT ??= 'development';

// Runs after jest-expo's setup, so only fetch is replaced and React Native's
// other polyfills stay. The live suite (GM_LIVE=1) keeps the real fetch.
const nodeFetch = (globalThis as { __nodeFetch?: typeof fetch }).__nodeFetch;
if (process.env.GM_LIVE === '1' && nodeFetch) {
    // Live suite: Node's fetch, not expo/fetch (stubbed under Jest). Locked,
    // because Expo re-installs its fetch when a module imports it (it then
    // logs 'fetch is not configurable' once and keeps this one).
    Object.defineProperty(globalThis, 'fetch', {
        value: nodeFetch,
        writable: false,
        configurable: false,
    });
} else if (process.env.GM_LIVE !== '1') {
    globalThis.fetch = (input, init) =>
        Promise.reject(
            new Error(
                'Unit tests must not use the network: ' +
                    `${describeRequest(input, init)}. ` +
                    'Use mockApi() from @/tests/mocks/mock-api.',
            ),
        );
}
setBaselineFetch(globalThis.fetch);

jest.mock('@react-native-community/netinfo', () =>
    require('@react-native-community/netinfo/jest/netinfo-mock.js'),
);
// Gesture Handler's own mocks; and under the Reanimated resolver worklets is
// its web build, whose UI runtime getter throws when Gesture Handler loads.
require('react-native-gesture-handler/jestSetup');
jest.mock('react-native-worklets', () => ({
    ...jest.requireActual('react-native-worklets'),
    getUIRuntimeHolder: () => undefined,
}));
jest.mock('react-native-keyboard-controller', () =>
    require('react-native-keyboard-controller/jest'),
);
jest.mock('expo-secure-store', () => require('./mocks/expo-secure-store'));
jest.mock('react-native-mmkv', () => require('./mocks/react-native-mmkv'));
jest.mock('@react-native-async-storage/async-storage', () =>
    require('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);
jest.mock('expo-clipboard', () => require('./mocks/expo-clipboard'));
jest.mock('expo-sharing', () => require('./mocks/expo-sharing'));
jest.mock('react-native-view-shot', () =>
    require('./mocks/react-native-view-shot'),
);
jest.mock('expo-local-authentication', () =>
    require('./mocks/expo-local-authentication'),
);
jest.mock('expo-notifications', () => require('./mocks/expo-notifications'));
