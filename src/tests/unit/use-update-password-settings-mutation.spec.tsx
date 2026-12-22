import { act, waitFor } from '@testing-library/react-native';
import { toast } from 'sonner-native';

import { useUpdatePasswordSettingsMutation } from '@/features/security-settings/model/hooks/use-update-password-settings-mutation';

import { makeQueryClient } from '@/shared/api/query-client';
import type { SessionUser } from '@/shared/lib/session/auth-types';
import { userQueryKeys } from '@/shared/lib/user-query-keys';

import { fixture } from '@/tests/mocks/fixtures';
import { mockApi } from '@/tests/mocks/mock-api';
import { renderHookWithProviders } from '@/tests/mocks/render-with-providers';

jest.mock('sonner-native', () => ({ toast: { error: jest.fn() } }));

const PAYLOAD = { currentPassword: 'Old-pass-1!', newPassword: 'New-pass-2!' };
const SIGNED_IN = fixture<{ user: SessionUser }>(
    'user/auth-sign-in-email/success',
).user;
const CHANGED_USER = { ...SIGNED_IN, name: 'Changed' };

async function change(result: {
    current: ReturnType<typeof useUpdatePasswordSettingsMutation>;
}) {
    await act(async () => {
        await result.current.mutateAsync(PAYLOAD).catch(() => undefined);
    });
}

describe('useUpdatePasswordSettingsMutation', () => {
    it('sends the change and caches the user when it has a username', async () => {
        // No recording of change-password yet: the reply is built from the
        // user of the sign-in recording.
        const api = mockApi().on('POST', '/auth/change-password', {
            status: 200,
            json: { token: 'made-up', user: CHANGED_USER },
        });
        const { result, queryClient } = await renderHookWithProviders(() =>
            useUpdatePasswordSettingsMutation(),
        );

        await change(result);

        expect(api.callsTo('POST', '/auth/change-password')[0]?.body).toEqual({
            ...PAYLOAD,
            revokeOtherSessions: true,
        });
        expect(queryClient.getQueryData(userQueryKeys.me())).toEqual(
            CHANGED_USER,
        );
    });

    it('marks the user stale when the answer has no username', async () => {
        mockApi().on('POST', '/auth/change-password', {
            status: 200,
            json: { user: { ...CHANGED_USER, username: null } },
        });
        const { result, queryClient } = await renderHookWithProviders(() =>
            useUpdatePasswordSettingsMutation(),
        );
        queryClient.setQueryData(userQueryKeys.me(), SIGNED_IN);

        await change(result);

        await waitFor(() =>
            expect(
                queryClient.getQueryState(userQueryKeys.me())?.isInvalidated,
            ).toBe(true),
        );
        expect(queryClient.getQueryData(userQueryKeys.me())).toEqual(SIGNED_IN);
    });

    it('fails with the message of the API', async () => {
        mockApi().on('POST', '/auth/change-password', {
            status: 400,
            json: { code: 'INVALID_PASSWORD', message: 'Invalid password' },
        });
        const { result } = await renderHookWithProviders(
            () => useUpdatePasswordSettingsMutation(),
            // The app's client, whose global handler toasts failures.
            { queryClient: makeQueryClient() },
        );

        await change(result);

        await waitFor(() =>
            expect(result.current.error?.message).toBe('Invalid password'),
        );
        expect(toast.error).not.toHaveBeenCalled();
    });

    it('fails with the fallback when nothing answers', async () => {
        mockApi().on('POST', '/auth/change-password', 'network-error');
        const { result } = await renderHookWithProviders(() =>
            useUpdatePasswordSettingsMutation(),
        );

        await change(result);

        await waitFor(() =>
            expect(result.current.error?.message).toBe(
                'Failed to update password. Please try again.',
            ),
        );
    });
});
