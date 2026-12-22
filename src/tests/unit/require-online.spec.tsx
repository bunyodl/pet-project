import { onlineManager } from '@tanstack/react-query';
import { renderHook } from '@testing-library/react-native';
import { WifiOff } from 'lucide-react-native';

import { useOnlineAction } from '@/features/auth-google/model/hooks/use-online-action';

import {
    OFFLINE_ACTION_MESSAGE,
    requireOnline,
} from '@/shared/lib/offline/require-online';
import { showToast } from '@/shared/ui/show-toast';

jest.mock('@/shared/ui/show-toast', () => ({ showToast: jest.fn() }));

const toastShown = jest.mocked(showToast);
const OFFLINE_TOAST = { message: OFFLINE_ACTION_MESSAGE, icon: WifiOff };

describe('refusing actions offline', () => {
    beforeEach(() => toastShown.mockClear());

    it('lets the action through online without a toast', () => {
        expect(requireOnline()).toBe(true);
        expect(toastShown).not.toHaveBeenCalled();
    });

    it('refuses offline with the offline message once', () => {
        onlineManager.setOnline(false);

        expect(requireOnline()).toBe(false);
        expect(toastShown).toHaveBeenCalledTimes(1);
        expect(toastShown).toHaveBeenCalledWith(OFFLINE_TOAST);
    });

    it('runs the wrapped action with its arguments online only', async () => {
        const action = jest.fn();
        const { result } = await renderHook(() => useOnlineAction(action));

        result.current('pick', 2);
        expect(action).toHaveBeenCalledWith('pick', 2);

        onlineManager.setOnline(false);
        result.current('pick', 3);
        expect(action).toHaveBeenCalledTimes(1);
        expect(toastShown).toHaveBeenCalledWith(OFFLINE_TOAST);
    });
});
