import { act, fireEvent, render, screen, waitFor } from '@testing-library/react-native';
import { authenticateAsync, type LocalAuthenticationError } from 'expo-local-authentication';
import { AccessibilityInfo, AppState, type AppStateStatus, Text } from 'react-native';

import { FaceIdLock } from '@/features/face-id-lock';
import { toSwitchFailureCopy } from '@/features/face-id-lock/lib/to-switch-failure-copy';
import { readFaceIdSetting } from '@/features/face-id-lock/model/face-id-setting-storage';
import {
    forgetFaceIdLock,
    setFaceIdLockEnabled,
    unlockFaceIdLock,
} from '@/features/face-id-lock/model/lock-store';

type LockStore = typeof import('@/features/face-id-lock/model/lock-store') &
    typeof import('@/features/face-id-lock/model/lock-snapshot');
type LocalAuthentication = typeof import('expo-local-authentication');

interface ColdStart {
    store: LockStore;
    authenticate: jest.MockedFunction<LocalAuthentication['authenticateAsync']>;
    changeApp: (status: AppStateStatus) => void;
}

const LOCKED = 'Greyball is locked';
const APP_TEXT = 'Your picks';
const OLD_BUILD = "This build of Greyball can't use Face ID yet. Install the latest build.";
const IOS_OPTION_KEYS = ['disableDeviceFallback', 'fallbackLabel', 'promptMessage'];
const SWITCH_MESSAGES: Array<[LocalAuthenticationError, string]> = [
    ['not_enrolled', 'Set up Face ID in iPhone Settings first'],
    ['passcode_not_set', 'Turn on a passcode in iPhone Settings first'],
    ['missing_usage_description' as LocalAuthenticationError, OLD_BUILD],
    ['not_available', 'Not available to Greyball on this phone. Check your phone Settings.'],
];
let now = 0;
let changeApp: (status: AppStateStatus) => void = () => {};

function renderApp() {
    return render(
        <FaceIdLock>
            <Text>{APP_TEXT}</Text>
        </FaceIdLock>,
    );
}

function appUnderLock() {
    return screen.getByTestId('face-id-lock-app', { includeHiddenElements: true });
}

async function spendInBackground(ms: number) {
    await act(async () => changeApp('background'));
    now += ms;
    await act(async () => changeApp('active'));
}

function coldStartWithSettingOn(nativeModule: boolean): ColdStart {
    const loaded: Partial<ColdStart> = {};
    jest.isolateModules(() => {
        jest.doMock('@/features/face-id-lock/model/face-id-setting-storage', () => ({
            readFaceIdSetting: () => true,
            writeFaceIdSetting() {},
        }));
        jest.doMock('@/features/face-id-lock/model/local-authentication', () => ({
            localAuthentication: nativeModule ? require('expo-local-authentication') : null,
        }));
        const lib: LocalAuthentication = require('expo-local-authentication');
        const reactNative: typeof import('react-native') = require('react-native');
        jest.mocked(reactNative.AppState.addEventListener).mockImplementation((_type, handler) => {
            loaded.changeApp = handler;
            return { remove: () => {} };
        });
        loaded.authenticate = jest.mocked(lib.authenticateAsync);
        loaded.store = {
            ...require('@/features/face-id-lock/model/lock-store'),
            ...require('@/features/face-id-lock/model/lock-snapshot'),
        };
    });
    jest.dontMock('@/features/face-id-lock/model/face-id-setting-storage');
    jest.dontMock('@/features/face-id-lock/model/local-authentication');
    return loaded as ColdStart;
}

beforeEach(async () => {
    jest.spyOn(Date, 'now').mockImplementation(() => now);
    jest.spyOn(AppState, 'addEventListener').mockImplementation((_type, handler) => {
        changeApp = handler;
        return { remove: () => {} };
    });
    await setFaceIdLockEnabled(true);
    jest.mocked(authenticateAsync).mockClear();
});

afterEach(async () => {
    jest.mocked(authenticateAsync).mockResolvedValue({ success: true });
    await act(() => unlockFaceIdLock());
    jest.restoreAllMocks();
});

describe('Face ID lock', () => {
    it('locks after 31 seconds in the background', async () => {
        jest.mocked(authenticateAsync).mockResolvedValueOnce({
            success: false,
            error: 'user_cancel',
        });
        await renderApp();

        await spendInBackground(31_000);

        expect(screen.getByText(LOCKED)).toBeOnTheScreen();
    });

    it('stays open after 10 seconds in the background', async () => {
        await renderApp();

        await spendInBackground(10_000);

        expect(screen.queryByText(LOCKED)).not.toBeOnTheScreen();
    });

    it('unlocks when the prompt succeeds', async () => {
        await renderApp();

        await spendInBackground(31_000);

        expect(authenticateAsync).toHaveBeenCalledTimes(1);
        expect(screen.queryByText(LOCKED)).not.toBeOnTheScreen();
    });

    it('keeps the lock after a failed prompt', async () => {
        jest.mocked(authenticateAsync).mockResolvedValue({
            success: false,
            error: 'authentication_failed',
        });
        await renderApp();
        await spendInBackground(31_000);

        await fireEvent.press(screen.getByRole('button', { name: 'Unlock Greyball' }));

        expect(authenticateAsync).toHaveBeenCalledTimes(2);
        expect(screen.getByText(LOCKED)).toBeOnTheScreen();
        expect(screen.getByRole('alert')).toHaveTextContent(/try again/);
    });

    it('hides the app from screen readers while locked and focuses the lock', async () => {
        const focus = jest.spyOn(AccessibilityInfo, 'sendAccessibilityEvent');
        let unlock: (result: { success: true }) => void = () => {};
        jest.mocked(authenticateAsync).mockReturnValueOnce(
            new Promise(resolve => {
                unlock = resolve;
            }),
        );
        await renderApp();
        expect(screen.getByText(APP_TEXT)).toBeOnTheScreen();

        await spendInBackground(31_000);

        expect(appUnderLock()).toHaveProp('importantForAccessibility', 'no-hide-descendants');
        expect(appUnderLock()).toHaveProp('accessibilityElementsHidden', true);
        expect(appUnderLock()).toHaveProp('aria-hidden', true);
        expect(screen.queryByText(APP_TEXT)).not.toBeOnTheScreen();
        expect(screen.getByRole('button', { name: 'Unlock Greyball' })).toBeOnTheScreen();
        expect(focus).toHaveBeenCalledWith(expect.anything(), 'focus');

        await act(async () => unlock({ success: true }));

        await waitFor(() => expect(screen.getByText(APP_TEXT)).toBeOnTheScreen());
        expect(appUnderLock()).toHaveProp('importantForAccessibility', 'auto');
        expect(appUnderLock()).toHaveProp('accessibilityElementsHidden', false);
        expect(appUnderLock()).toHaveProp('aria-hidden', false);
    });

    it('turns on only with biometrics, never the passcode', async () => {
        await setFaceIdLockEnabled(false);
        jest.mocked(authenticateAsync).mockResolvedValueOnce({
            success: false,
            error: 'not_available',
        });

        const failure = await setFaceIdLockEnabled(true);

        expect(authenticateAsync).toHaveBeenLastCalledWith(
            expect.objectContaining({ disableDeviceFallback: true }),
        );
        expect(failure).toEqual({ failure: 'unavailable', code: 'not_available' });
    });

    it('turns on with only the options iOS reads', async () => {
        await setFaceIdLockEnabled(false);

        await setFaceIdLockEnabled(true);

        const [options] = jest.mocked(authenticateAsync).mock.lastCall ?? [];
        expect(Object.keys(options ?? {}).sort()).toEqual(IOS_OPTION_KEYS);
        expect(options).toMatchObject({ disableDeviceFallback: true, fallbackLabel: '' });
    });

    it('account deletion turns the lock off and opens the app without a prompt', async () => {
        jest.mocked(authenticateAsync).mockResolvedValue({ success: false, error: 'user_cancel' });
        await renderApp();
        await spendInBackground(31_000);
        expect(screen.getByText(LOCKED)).toBeOnTheScreen();
        jest.mocked(authenticateAsync).mockClear();

        await act(async () => forgetFaceIdLock());
        await spendInBackground(31_000);

        expect(screen.queryByText(LOCKED)).not.toBeOnTheScreen();
        expect(screen.getByText(APP_TEXT)).toBeOnTheScreen();
        expect(readFaceIdSetting()).toBe(false);
        expect(authenticateAsync).not.toHaveBeenCalled();
    });

    it.each(SWITCH_MESSAGES)('shows its own message for %s', async (code, message) => {
        await setFaceIdLockEnabled(false);
        jest.mocked(authenticateAsync).mockResolvedValueOnce({ success: false, error: code });

        const result = await setFaceIdLockEnabled(true);

        expect(result?.code).toBe(code);
        expect(result && toSwitchFailureCopy(result.failure, 'faceId')).toBe(message);
    });
});

describe('Face ID lock on a cold start', () => {
    it('locks and prompts, and a failed prompt stays locked', async () => {
        const { store, authenticate } = coldStartWithSettingOn(true);
        authenticate.mockResolvedValueOnce({
            success: false,
            error: 'user_cancel',
        });

        expect(store.getFaceIdLockSnapshot().locked).toBe(true);
        store.subscribeFaceIdLock(() => {});

        expect(authenticate).toHaveBeenCalledTimes(1);
        await waitFor(() => expect(store.getFaceIdLockSnapshot().failure).toBe('cancelled'));
        expect(store.getFaceIdLockSnapshot().locked).toBe(true);
    });

    it('unlocks when the prompt succeeds', async () => {
        const { store, authenticate } = coldStartWithSettingOn(true);
        authenticate.mockResolvedValueOnce({ success: true });

        store.subscribeFaceIdLock(() => {});

        await waitFor(() => expect(store.getFaceIdLockSnapshot().locked).toBe(false));
    });

    it('never locks when the native module is missing', async () => {
        const cold = coldStartWithSettingOn(false);
        cold.store.subscribeFaceIdLock(() => {});

        cold.changeApp('background');
        now += 31_000;
        cold.changeApp('active');

        expect(cold.store.getFaceIdLockSnapshot()).toMatchObject({
            enabled: false,
            locked: false,
            covered: false,
        });
        expect(await cold.store.setFaceIdLockEnabled(true)).toEqual({
            failure: 'old-build',
            code: 'native_module_missing',
        });
        expect(cold.authenticate).not.toHaveBeenCalled();
    });
});
