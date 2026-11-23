import {
    act,
    cleanup,
    render,
    screen,
    waitFor,
} from '@testing-library/react-native';
import { Text } from 'react-native';

import { QueryProvider } from '@/app-shell/providers/query-provider';
import { SessionProvider } from '@/app-shell/providers/session-provider';

import { authenticatedApiClient } from '@/entities/user/api/authenticated-api-client';

import {
    QUERY_CACHE_STORAGE_KEY,
    saveQueryCacheNow,
} from '@/shared/lib/offline/query-persistence';
import { queryCacheStorage } from '@/shared/lib/offline/storage';
import { markPreviewSession } from '@/shared/lib/session/preview-session';
import { SESSION_COOKIE_NAME } from '@/shared/lib/session/session-cookie';
import {
    endSession,
    setSessionCookie,
} from '@/shared/lib/session/session-store';
import { useGetCurrentUser } from '@/shared/lib/session/use-get-current-user';
import { getQueryClient } from '@/shared/utils/query-client';

import { fixture } from '@/tests/mocks/fixtures';
import { jsonFixture, mockApi } from '@/tests/mocks/mock-api';
import {
    createTestQueryClient,
    renderWithProviders,
} from '@/tests/mocks/render-with-providers';

const FAKE_COOKIE = `${SESSION_COOKIE_NAME}=fake-token.fake-signature`;
const { user } = fixture<{ user: { username: string } }>(
    'user/auth-get-session/signed-in',
);

function CurrentUser() {
    const { data } = useGetCurrentUser();
    return <Text>{data === null ? 'signed out' : data?.username}</Text>;
}

/** A signed-in phone with private and public data in memory and on disk. */
async function renderSignedIn() {
    await setSessionCookie(FAKE_COOKIE);
    const queryClient = createTestQueryClient();
    queryClient.setQueryData(['user', 'me'], user);
    queryClient.setQueryData(['user', 'accounts'], [{ id: 'acc' }]);
    queryClient.setQueryData(['prediction', 'profile', 'me'], { level: 3 });
    queryClient.setQueryData(['event', 'list'], ['UFC 300']);
    await saveQueryCacheNow(queryClient);
    const view = await renderWithProviders(
        <SessionProvider>
            <CurrentUser />
        </SessionProvider>,
        { queryClient },
    );
    expect(screen.getByText(user.username)).toBeOnTheScreen();
    return { ...view, queryClient };
}

const rawSaved = async () =>
    (await queryCacheStorage.getItem(QUERY_CACHE_STORAGE_KEY)) ?? '{}';

/** The saved copy as `{ '<query key>': data }`. */
async function savedQueries() {
    const raw = await rawSaved();
    const saved = JSON.parse(raw ?? '{}') as {
        clientState: {
            queries: { queryKey: unknown; state: { data: unknown } }[];
        };
    };
    return Object.fromEntries(
        saved.clientState.queries.map(query => [
            JSON.stringify(query.queryKey),
            query.state.data,
        ]),
    );
}

const AFTER_SESSION_END = {
    '["user","me"]': null,
    '["event","list"]': ['UFC 300'],
};

afterEach(async () => {
    await cleanup();
    getQueryClient().clear();
});

describe('SessionProvider', () => {
    it('clears private data at once when the session ends', async () => {
        const { queryClient, unmount } = await renderSignedIn();

        await act(() => endSession());

        await waitFor(() =>
            expect(screen.getByText('signed out')).toBeOnTheScreen(),
        );
        expect(await savedQueries()).toEqual(AFTER_SESSION_END);
        expect(queryClient.getQueryData(['user', 'accounts'])).toBeUndefined();
        expect(
            queryClient.getQueryData(['prediction', 'profile', 'me']),
        ).toBeUndefined();

        await unmount();
        queryClient.setQueryData(['user', 'me'], user);
        await setSessionCookie(FAKE_COOKIE);
        await endSession();
        // Lets a listener that is wrongly still there finish its work.
        await new Promise(resolve => setTimeout(resolve, 0));
        expect(queryClient.getQueryData(['user', 'me'])).toEqual(user);
    });

    it('clears a saved user whose cookie is gone, once the copy is back', async () => {
        const saved = createTestQueryClient();
        saved.setQueryData(['user', 'me'], user);
        saved.setQueryData(['prediction', 'profile', 'me'], { level: 3 });
        saved.setQueryData(['event', 'list'], ['UFC 300']);
        await saveQueryCacheNow(saved);

        await render(
            <QueryProvider>
                <CurrentUser />
            </QueryProvider>,
        );

        await waitFor(() =>
            expect(screen.getByText('signed out')).toBeOnTheScreen(),
        );
        expect(await savedQueries()).toEqual(AFTER_SESSION_END);
        expect(
            getQueryClient().getQueryData(['prediction', 'profile', 'me']),
        ).toBeUndefined();
    });

    it('clears a user left in memory when the saved copy is unreadable', async () => {
        await queryCacheStorage.setItem(QUERY_CACHE_STORAGE_KEY, '{not json');
        getQueryClient().setQueryData(['user', 'me'], user);
        getQueryClient().setQueryData(['prediction', 'profile', 'me'], {
            level: 3,
        });

        await render(
            <QueryProvider>
                <CurrentUser />
            </QueryProvider>,
        );

        await waitFor(() =>
            expect(screen.getByText('signed out')).toBeOnTheScreen(),
        );
        expect(
            getQueryClient().getQueryData(['prediction', 'profile', 'me']),
        ).toBeUndefined();
    });

    it('clears private data when an API call finds the session gone', async () => {
        await renderSignedIn();
        mockApi()
            .on(
                'GET',
                '/predictions/me/profile',
                jsonFixture(
                    'prediction/get-predictions-me-profile/error-signed-out',
                ),
            )
            .on('GET', '/auth/get-session', { json: null });

        await act(() =>
            authenticatedApiClient('/predictions/me/profile').catch(
                () => undefined,
            ),
        );

        await waitFor(() =>
            expect(screen.getByText('signed out')).toBeOnTheScreen(),
        );
        expect(await savedQueries()).toEqual(AFTER_SESSION_END);
    });

    // Last on purpose: the preview mark lasts for the rest of the file.
    it('keeps a marked preview user that has no cookie', async () => {
        const saved = createTestQueryClient();
        saved.setQueryData(['user', 'me'], user);
        await saveQueryCacheNow(saved);
        markPreviewSession();

        await render(
            <QueryProvider>
                <CurrentUser />
            </QueryProvider>,
        );
        // Lets a wrongly running cleanup finish its work.
        await new Promise(resolve => setTimeout(resolve, 0));

        expect(screen.getByText(user.username)).toBeOnTheScreen();
        expect(getQueryClient().getQueryData(['user', 'me'])).toEqual(user);
    });
});
