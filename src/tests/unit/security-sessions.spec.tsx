import { dehydrate, hashKey } from '@tanstack/react-query';
import { act, waitFor } from '@testing-library/react-native';

import { useRevokeSession, useSessions } from '@/features/security-settings';
import type { SessionList } from '@/features/security-settings/api/contracts/security.contract';
import { describeUserAgent } from '@/features/security-settings/lib/describe-user-agent';
import { securityQueryKeys } from '@/features/security-settings/model/query-keys';

import { NEUTRAL_USER_AGENT } from '@/shared/config/user-agent';
import { shouldPersistQuery } from '@/shared/lib/offline/query-persistence';

import { jsonFixture, mockApi } from '@/tests/mocks/mock-api';
import { renderHookWithProviders } from '@/tests/mocks/render-with-providers';

function mockSessions() {
    return mockApi()
        .on(
            'GET',
            '/auth/list-sessions',
            jsonFixture('user/auth-list-sessions/constructed-two-devices'),
        )
        .on('GET', '/auth/get-session', jsonFixture('user/auth-get-session/signed-in'));
}

function useSessionsScreen() {
    return { list: useSessions(), ...useRevokeSession() };
}

describe('security sessions', () => {
    it('signs out the tapped device once and loads the list again', async () => {
        const api = mockSessions().on('POST', '/auth/revoke-session', {
            // No recording of revoke-session yet.
            status: 200,
            json: { status: true },
        });
        const { result } = await renderHookWithProviders(useSessionsScreen);
        await waitFor(() => expect(result.current.list.data).toHaveLength(2));

        await act(async () => {
            result.current.revoke('43');
            result.current.revoke('43');
        });

        await waitFor(() => expect(api.callsTo('GET', '/auth/list-sessions')).toHaveLength(2));
        expect(api.callsTo('POST', '/auth/revoke-session')).toHaveLength(1);
        expect(api.callsTo('POST', '/auth/revoke-session')[0]?.body).toEqual({
            token: 'fake-token-other-device',
        });
    });

    it('keeps the list out of the offline cache and shows no token', async () => {
        mockSessions();
        const { result, queryClient } = await renderHookWithProviders(useSessions);
        await waitFor(() => expect(result.current.data).toHaveLength(2));

        expect(result.current.data?.[0]).toEqual({
            id: '42',
            device: 'Greyball app on iOS',
            lastActiveAt: '2026-11-18T20:06:00.448Z',
            current: true,
        });
        expect(JSON.stringify(result.current.data)).not.toContain('token');
        expect(
            queryClient.getQueryData<SessionList>(securityQueryKeys.sessions())?.sessions[0],
        ).not.toHaveProperty('token');
        const persisted = dehydrate(queryClient, {
            shouldDehydrateQuery: shouldPersistQuery,
        }).queries.map(query => query.queryHash);
        expect(persisted).not.toContain(hashKey(securityQueryKeys.sessions()));
    });

    it('fails the list when this device cannot be told apart', async () => {
        mockSessions().on('GET', '/auth/get-session', {
            status: 500,
            json: { message: 'Internal Server Error' },
        });
        const { result } = await renderHookWithProviders(useSessions);

        await waitFor(() => expect(result.current.isError).toBe(true));
        expect(result.current.data).toBeUndefined();
    });

    it("names a session from the app's neutral User-Agent as the Greyball app", () => {
        expect(describeUserAgent(NEUTRAL_USER_AGENT)).toBe('Greyball app');
    });
});
