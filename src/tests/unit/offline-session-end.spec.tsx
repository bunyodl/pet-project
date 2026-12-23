import { hashKey, type QueryClient, type QueryKey } from '@tanstack/react-query';
import { act, cleanup, waitFor } from '@testing-library/react-native';
import * as Notifications from 'expo-notifications';

import { SessionProvider } from '@/app-shell/providers/session-provider';

import { useLogoutMutation } from '@/features/auth-sign-out/model/hooks/use-logout-mutation';
import { clearLocalUserData } from '@/features/delete-account/lib/clear-local-user-data';
import { useDeleteAccountMutation } from '@/features/delete-account/model/hooks/use-delete-account-mutation';
import { readReminders } from '@/features/event-reminder/model/reminder-storage';
import { emptyFollowState } from '@/features/follow/lib/follow-state';
import { readFollowState } from '@/features/follow/model/follow-storage';
import { notificationsFeedKeys } from '@/features/notifications-feed/model/query-keys';
import { readPredictionSettings } from '@/features/prediction-settings/model/prediction-settings-storage';
import { readRecentViews } from '@/features/recently-viewed/model/recent-views-storage';
import {
    getRecentViews,
    recordRecentView,
} from '@/features/recently-viewed/model/recent-views-store';
import { readSavedEvents } from '@/features/save-event/model/saved-events-storage';
import {
    readRecentSearches,
    writeRecentSearches,
} from '@/features/search-history/lib/search-history-storage';
import { searchHistoryQueryKeys } from '@/features/search-history/model/query-keys';
import { securityQueryKeys } from '@/features/security-settings/model/query-keys';

import { eventQueryKeys } from '@/entities/event';
import { fighterQueryKeys } from '@/entities/fighter';
import { organizationQueryKeys } from '@/entities/organization';
import { predictionQueryKeys } from '@/entities/prediction';

import { authenticatedApiClient } from '@/shared/api/authenticated-api-client';
import { defaultPredictionSettings } from '@/shared/api/mock/prediction-settings/prediction-settings-data';
import { readRoundCards } from '@/shared/api/mock/round-scoring/round-scoring-store';
import { wrappedData } from '@/shared/api/mock/wrapped/wrapped-data';
import { QUERY_CACHE_STORAGE_KEY, saveQueryCacheNow } from '@/shared/lib/offline/query-persistence';
import { queryCacheStorage } from '@/shared/lib/offline/storage';
import { SESSION_COOKIE_NAME } from '@/shared/lib/session/session-cookie';
import { setSessionCookie } from '@/shared/lib/session/session-store';
import { userQueryKeys } from '@/shared/lib/user-query-keys';

import { fixture } from '@/tests/mocks/fixtures';
import { jsonFixture, mockApi } from '@/tests/mocks/mock-api';
import {
    createTestQueryClient,
    renderHookWithProviders,
    renderWithProviders,
} from '@/tests/mocks/render-with-providers';

const { user } = fixture<{
    user: { id: string; email: string; username: string };
}>('user/auth-get-session/signed-in');
const FAKE_COOKIE = `${SESSION_COOKIE_NAME}=fake-token.fake-signature`;
const EVENT_SLUG = 'qa-community-predictions-before-the-fight-59934';

const PRIVATE: Record<string, [QueryKey, string]> = {
    profile: [
        predictionQueryKeys.profile(),
        'prediction/get-predictions-me-profile/constructed-success',
    ],
    picks: [
        predictionQueryKeys.picksInfinite('active'),
        'prediction/get-predictions-me-picks/constructed-active',
    ],
    eventPicks: [
        predictionQueryKeys.userEventPredictions(EVENT_SLUG),
        'prediction/get-predictions-event-me/constructed-two-picks',
    ],
    predictionStats: [
        predictionQueryKeys.eventStats(EVENT_SLUG),
        'prediction/get-event-prediction-stats/with-votes',
    ],
};
const NOT_SAVED: Record<string, [QueryKey, unknown]> = {
    sessions: [
        securityQueryKeys.sessions(),
        fixture('user/auth-list-sessions/constructed-two-devices'),
    ],
    feed: [notificationsFeedKeys.feed(user.id), [{ id: 'n1', read: false }]],
};
const PUBLIC: [QueryKey, string][] = [
    [eventQueryKeys.detailsBySlug(EVENT_SLUG), 'event/get-event-details/scheduled-predictions'],
    [fighterQueryKeys.detail('khamzat-chimaev-76318'), 'fighter/get-fighter-details/many-records'],
    [
        organizationQueryKeys.detail({
            organizationSlug: 'ultimate-fighting-championship-20',
        }),
        'organization/get-organization-details/ufc',
    ],
];
const LOCAL_STORES: [string, string][] = [
    [`greyball.follow.${user.id}`, '{"fighters":[{"slug":"khamzat"}]}'],
    [`greyball.saved-events.${user.id}`, '[{"slug":"ufc-300"}]'],
    [`greyball.event-reminders.${user.id}`, '{"ufc-300":{"notificationId":"n1"}}'],
    [`greyball.round-scoring.${user.id}`, '{"fight-1":[]}'],
    [`greyball.prediction-settings.${user.id}`, '{"confirmPicks":false}'],
    [`greyball.notifications-feed.read.${user.id}`, '["n1"]'],
    [`greyball.wrapped-invite-dismissed.${wrappedData.year}.${user.id}`, '1'],
];

const VIEWED = { kind: 'fighter', slug: 'khamzat-chimaev-76318', name: 'Khamzat Chimaev' } as const;

async function seedDeviceHistory(client: QueryClient): Promise<void> {
    await writeRecentSearches(['khamzat']);
    await client.prefetchQuery({
        queryKey: searchHistoryQueryKeys.all,
        queryFn: readRecentSearches,
        meta: { persist: false },
    });
    await recordRecentView(VIEWED);
}

async function expectDeviceHistoryKept(client: QueryClient): Promise<void> {
    expect(client.getQueryData(searchHistoryQueryKeys.all)).toEqual(['khamzat']);
    expect(await readRecentSearches()).toEqual(['khamzat']);
    expect(getRecentViews()).toEqual([VIEWED]);
    expect(await readRecentViews()).toEqual([VIEWED]);
}

async function expectDeviceHistoryGone(client: QueryClient): Promise<void> {
    expect(client.getQueryData(searchHistoryQueryKeys.all)).toBeUndefined();
    expect(await readRecentSearches()).toEqual([]);
    await waitFor(() => expect(getRecentViews()).toEqual([]));
    await waitFor(async () => expect(await readRecentViews()).toEqual([]));
}

const rawSaved = async () => (await queryCacheStorage.getItem(QUERY_CACHE_STORAGE_KEY)) ?? '';

async function savedKeys(): Promise<string[]> {
    const { clientState } = JSON.parse(await rawSaved());
    return clientState.queries.map((query: { queryHash: string }) => query.queryHash);
}

async function seedSignedIn(): Promise<QueryClient> {
    await setSessionCookie(FAKE_COOKIE);
    const client = createTestQueryClient();
    client.setQueryData(userQueryKeys.me(), user);
    for (const [key, id] of [...Object.values(PRIVATE), ...PUBLIC]) {
        client.setQueryData(key, fixture(id));
    }
    for (const [queryKey, data] of Object.values(NOT_SAVED)) {
        await client.prefetchQuery({
            queryKey,
            queryFn: () => data,
            meta: { persist: false },
        });
    }
    for (const [key, value] of LOCAL_STORES) {
        await queryCacheStorage.setItem(key, value);
    }
    await saveQueryCacheNow(client);
    return client;
}

async function expectOnlyPublicLeft(client: QueryClient) {
    const privateKeys = [...Object.values(PRIVATE), ...Object.values(NOT_SAVED)];
    for (const [key] of privateKeys) {
        expect(client.getQueryData(key)).toBeUndefined();
    }
    expect(client.getQueryData(userQueryKeys.me())).toBeNull();
    for (const [key, id] of PUBLIC) {
        expect(client.getQueryData(key)).toEqual(fixture(id));
    }
    expect((await savedKeys()).sort()).toEqual(
        [userQueryKeys.me(), ...PUBLIC.map(([key]) => key)].map(hashKey).sort(),
    );
}

async function expectLocalStoresKeptForTheirOwner() {
    for (const [key, value] of LOCAL_STORES) {
        expect(await queryCacheStorage.getItem(key)).toBe(value);
    }
    expect(await readSavedEvents(user.id)).toHaveLength(1);
    for (const stranger of ['guest', 'another-user']) {
        expect(await readFollowState(stranger)).toEqual(emptyFollowState);
        expect(await readSavedEvents(stranger)).toEqual([]);
        expect(await readReminders(stranger)).toEqual({});
        expect(await readRoundCards(stranger)).toEqual({});
        expect(await readPredictionSettings(stranger)).toEqual(defaultPredictionSettings);
    }
}

afterEach(async () => {
    await cleanup();
});

describe('offline copy at session end', () => {
    it('signed-in saved copy holds no cookie, token or password', async () => {
        const client = await seedSignedIn();

        const raw = await rawSaved();

        expect(raw).toContain(EVENT_SLUG);
        expect(raw).not.toMatch(/session_token|fake-token|"token"|cookie|password/i);
        client.clear();
    });

    it('sign-out removes private data from memory and the saved copy at once', async () => {
        mockApi().on('POST', '/auth/sign-out', { json: { success: true } });
        const client = await seedSignedIn();
        await seedDeviceHistory(client);
        const { result } = await renderHookWithProviders(() => useLogoutMutation(), {
            queryClient: client,
        });

        await act(() => result.current.mutateAsync());

        await expectOnlyPublicLeft(client);
        await expectLocalStoresKeptForTheirOwner();
        await expectDeviceHistoryKept(client);
        client.clear();
    });

    it('a 401 session end removes the same private data', async () => {
        const client = await seedSignedIn();
        await seedDeviceHistory(client);
        await renderWithProviders(<SessionProvider>{null}</SessionProvider>, {
            queryClient: client,
        });
        mockApi()
            .on(
                'GET',
                '/predictions/me/profile',
                jsonFixture('prediction/get-predictions-me-profile/error-signed-out'),
            )
            .on('GET', '/auth/get-session', { json: null });

        await act(() => authenticatedApiClient('/predictions/me/profile').catch(() => undefined));

        await waitFor(() => expect(client.getQueryData(userQueryKeys.me())).toBeNull());
        await waitFor(async () => expectOnlyPublicLeft(client));
        await expectLocalStoresKeptForTheirOwner();
        await expectDeviceHistoryKept(client);
        client.clear();
    });

    it('account deletion removes the local per-user stores', async () => {
        const client = await seedSignedIn();

        await clearLocalUserData(user, client);

        for (const [key] of LOCAL_STORES) {
            expect(await queryCacheStorage.getItem(key)).toBeNull();
        }
        expect(Notifications.cancelScheduledNotificationAsync).toHaveBeenCalledWith('n1');
        client.clear();
    });

    it('account deletion also clears search history and recently viewed', async () => {
        mockApi()
            .on('POST', '/auth/delete-user', { json: { success: true, message: 'User deleted' } })
            .on('GET', '/auth/get-session', jsonFixture('user/auth-get-session/signed-in'));
        const client = await seedSignedIn();
        await seedDeviceHistory(client);
        const { result } = await renderHookWithProviders(() => useDeleteAccountMutation(), {
            queryClient: client,
        });

        await act(() => result.current.mutateAsync());

        await expectDeviceHistoryGone(client);
        client.clear();
    });
});
