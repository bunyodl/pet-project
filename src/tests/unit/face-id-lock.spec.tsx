import { act, fireEvent, render, screen } from '@testing-library/react-native';
import { authenticateAsync } from 'expo-local-authentication';
import { AppState, type AppStateStatus } from 'react-native';

import { FaceIdLock } from '@/features/face-id-lock';
import {
    setFaceIdLockEnabled,
    unlockFaceIdLock,
} from '@/features/face-id-lock/model/lock-store';

const LOCKED = 'Greyball is locked';
let now = 0;
let changeApp: (status: AppStateStatus) => void = () => {};

async function spendInBackground(ms: number) {
    await act(async () => changeApp('background'));
    now += ms;
    await act(async () => changeApp('active'));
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
    });
});
