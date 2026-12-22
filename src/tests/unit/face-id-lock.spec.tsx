import {
    act,
    fireEvent,
    render,
    screen,
    waitFor,
} from '@testing-library/react-native';
import { authenticateAsync } from 'expo-local-authentication';
import { AppState, type AppStateStatus } from 'react-native';

import { FaceIdLock } from '@/features/face-id-lock';
import {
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
let now = 0;
let changeApp: (status: AppStateStatus) => void = () => {};

async function spendInBackground(ms: number) {
    await act(async () => changeApp('background'));
    now += ms;
    await act(async () => changeApp('active'));
}

function coldStartWithSettingOn(nativeModule: boolean): ColdStart {
    const loaded: Partial<ColdStart> = {};
    jest.isolateModules(() => {
        jest.doMock(
            '@/features/face-id-lock/model/face-id-setting-storage',
            () => ({ readFaceIdSetting: () => true, writeFaceIdSetting() {} }),
        );
        jest.doMock(
            '@/features/face-id-lock/model/local-authentication',
            () => ({
                localAuthentication: nativeModule
                    ? require('expo-local-authentication')
                    : null,
            }),
        );
        const lib: LocalAuthentication = require('expo-local-authentication');
        const reactNative: typeof import('react-native') = require('react-native');
        jest.mocked(reactNative.AppState.addEventListener).mockImplementation(
            (_type, handler) => {
                loaded.changeApp = handler;
                return { remove: () => {} };
            },
        );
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
    jest.spyOn(AppState, 'addEventListener').mockImplementation(
        (_type, handler) => {
            changeApp = handler;
            return { remove: () => {} };
        },
    );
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
        await render(<FaceIdLock />);

        await spendInBackground(31_000);

        expect(screen.getByText(LOCKED)).toBeOnTheScreen();
    });

    it('stays open after 10 seconds in the background', async () => {
        await render(<FaceIdLock />);

        await spendInBackground(10_000);

        expect(screen.queryByText(LOCKED)).not.toBeOnTheScreen();
    });

    it('unlocks when the prompt succeeds', async () => {
        await render(<FaceIdLock />);

        await spendInBackground(31_000);

        expect(authenticateAsync).toHaveBeenCalledTimes(1);
        expect(screen.queryByText(LOCKED)).not.toBeOnTheScreen();
    });

    it('keeps the lock after a failed prompt', async () => {
        jest.mocked(authenticateAsync).mockResolvedValue({
            success: false,
            error: 'authentication_failed',
        });
        await render(<FaceIdLock />);
        await spendInBackground(31_000);

        await fireEvent.press(
            screen.getByRole('button', { name: 'Unlock Greyball' }),
        );

        expect(authenticateAsync).toHaveBeenCalledTimes(2);
        expect(screen.getByText(LOCKED)).toBeOnTheScreen();
        expect(screen.getByRole('alert')).toHaveTextContent(/try again/);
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
        expect(failure).toBe('unavailable');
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
        await waitFor(() =>
            expect(store.getFaceIdLockSnapshot().failure).toBe('cancelled'),
        );
        expect(store.getFaceIdLockSnapshot().locked).toBe(true);
    });

    it('unlocks when the prompt succeeds', async () => {
        const { store, authenticate } = coldStartWithSettingOn(true);
        authenticate.mockResolvedValueOnce({ success: true });

        store.subscribeFaceIdLock(() => {});

        await waitFor(() =>
            expect(store.getFaceIdLockSnapshot().locked).toBe(false),
        );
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
        expect(await cold.store.setFaceIdLockEnabled(true)).toBe('unavailable');
        expect(cold.authenticate).not.toHaveBeenCalled();
    });
});
