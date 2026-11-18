import { act, waitFor } from '@testing-library/react-native';

import { useLogoutMutation } from '@/features/auth-sign-out/model/hooks/use-logout-mutation';

import { SESSION_COOKIE_NAME } from '@/shared/lib/session/session-cookie';
import { setSessionCookie } from '@/shared/lib/session/session-store';

import { mockApi } from '@/tests/mocks/mock-api';
import {
    createTestQueryClient,
    renderHookWithProviders,
} from '@/tests/mocks/render-with-providers';

const ME = { id: 'u1', username: 'tester' };

async function renderSignedIn() {
    await setSessionCookie(`${SESSION_COOKIE_NAME}=fake-token.fake-signature`);
    const queryClient = createTestQueryClient();
    queryClient.setQueryData(['user', 'me'], ME);
    queryClient.setQueryData(['user', 'accounts'], [{ id: 'acc' }]);
    queryClient.setQueryData(['prediction', 'profile', 'me'], { level: 3 });
    queryClient.setQueryData(['prediction', 'event-stats', 'x'], { n: 1 });
    queryClient.setQueryData(['event', 'list'], ['UFC 300']);
    const view = await renderHookWithProviders(() => useLogoutMutation(), {
        queryClient,
    });
    return { ...view, queryClient };
}

describe('useLogoutMutation', () => {
    it('signs out and clears the private data, keeps the public data', async () => {
        const api = mockApi().on('POST', '/auth/sign-out', {
            json: { success: true },
        });
        const { result, queryClient } = await renderSignedIn();

        await act(() => result.current.mutateAsync());

        expect(api.callsTo('POST', '/auth/sign-out')).toHaveLength(1);
        expect(queryClient.getQueryData(['event', 'list'])).toEqual([
            'UFC 300',
        ]);
        expect(queryClient.getQueryData(['user', 'me'])).toBeNull();
        expect(queryClient.getQueryData(['user', 'accounts'])).toBeUndefined();
        expect(
            queryClient.getQueryData(['prediction', 'profile', 'me']),
        ).toBeUndefined();
        expect(
            queryClient.getQueryData(['prediction', 'event-stats', 'x']),
        ).toBeUndefined();
    });

    it('rejects with the API message and keeps the user signed in', async () => {
        mockApi().on('POST', '/auth/sign-out', {
            status: 500,
            json: { message: 'Server exploded' },
        });
        const { result, queryClient } = await renderSignedIn();

        await act(() =>
            expect(result.current.mutateAsync()).rejects.toThrow(
                'Server exploded',
            ),
        );

        await waitFor(() => expect(result.current.isError).toBe(true));
        expect(queryClient.getQueryData(['user', 'me'])).toEqual(ME);
        expect(queryClient.getQueryData(['user', 'accounts'])).toBeDefined();
        expect(
            queryClient.getQueryData(['prediction', 'profile', 'me']),
        ).toBeDefined();
    });

    it('rejects with a plain message when the network fails', async () => {
        mockApi().on('POST', '/auth/sign-out', 'network-error');
        const { result, queryClient } = await renderSignedIn();

        await act(() =>
            expect(result.current.mutateAsync()).rejects.toThrow(
                'Failed to sign out',
            ),
        );

        expect(queryClient.getQueryData(['user', 'me'])).toEqual(ME);
        expect(
            queryClient.getQueryData(['prediction', 'profile', 'me']),
        ).toBeDefined();
    });
});
