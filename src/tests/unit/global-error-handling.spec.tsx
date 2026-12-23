import { type QueryClient, timeoutManager, useMutation } from '@tanstack/react-query';
import { waitFor } from '@testing-library/react-native';

import { apiClient } from '@/shared/api/api-client';
import { makeQueryClient } from '@/shared/api/query-client';
import { showToast } from '@/shared/ui/show-toast';

import { jsonFixture, mockApi } from '@/tests/mocks/mock-api';
import { renderHookWithProviders } from '@/tests/mocks/render-with-providers';

jest.mock('@/shared/ui/show-toast', () => ({ showToast: jest.fn() }));

const toastShown = jest.mocked(showToast);

// The 5-minute mutation collection timer would keep Jest from exiting;
// unref'd timers do not.
timeoutManager.setTimeoutProvider({
    setTimeout: (callback, delay) => setTimeout(callback, delay).unref(),
    clearTimeout: id => clearTimeout(id),
    setInterval: (callback, delay) => setInterval(callback, delay).unref(),
    clearInterval: id => clearInterval(id),
});

let queryClient: QueryClient;

beforeEach(() => {
    toastShown.mockClear();
    queryClient = makeQueryClient();
    mockApi().on('GET', '/fights/missing', jsonFixture('event/get-fight/error-unknown-id'));
});

const failingCall = () => apiClient('/fights/missing');

describe('failed actions', () => {
    it('shows one toast with the API message', async () => {
        const { result } = await renderHookWithProviders(
            () => useMutation({ mutationFn: failingCall }),
            { queryClient },
        );

        result.current.mutate();

        await waitFor(() => expect(result.current.isError).toBe(true));
        expect(toastShown).toHaveBeenCalledTimes(1);
        expect(toastShown).toHaveBeenCalledWith({
            message: "The fight doesn't exist",
            tone: 'loss',
        });
    });

    it('leaves a mutation with its own onError to that handler', async () => {
        const onError = jest.fn();
        const { result } = await renderHookWithProviders(
            () => useMutation({ mutationFn: failingCall, onError }),
            { queryClient },
        );

        result.current.mutate();

        await waitFor(() => expect(onError).toHaveBeenCalledTimes(1));
        expect(toastShown).not.toHaveBeenCalled();
    });
});
