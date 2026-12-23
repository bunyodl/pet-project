import { act, screen, waitFor } from '@testing-library/react-native';
import { Text } from 'react-native';

import { SessionGate } from '@/entities/user/ui/session-gate';
import { SignedOutOnly } from '@/entities/user/ui/signed-out-only';

import { useGetCurrentUser } from '@/shared/hooks/use-get-current-user';
import { SESSION_COOKIE_NAME } from '@/shared/lib/session/session-cookie';
import { endSession, setSessionCookie } from '@/shared/lib/session/session-store';
import { userQueryKeys } from '@/shared/lib/user-query-keys';

import { jsonFixture, mockApi } from '@/tests/mocks/mock-api';
import { renderWithProviders } from '@/tests/mocks/render-with-providers';

const mockRedirect = jest.fn();

jest.mock('expo-router', () => ({
    Redirect: ({ href }: { href: string }) => {
        mockRedirect(href);
        return null;
    },
}));
jest.mock('@/shared/hooks/use-current-path', () => ({
    useCurrentPath: () => '/me/settings?tab=password',
}));

function SessionProbe() {
    const { data } = useGetCurrentUser();
    if (data === undefined) {
        return null;
    }
    return <Text>{data === null ? 'signed out' : 'signed in'}</Text>;
}

const FAKE_COOKIE = `${SESSION_COOKIE_NAME}=fake-token.fake-signature`;

async function signIn(gate?: Promise<void>) {
    await setSessionCookie(FAKE_COOKIE);
    const reply = jsonFixture('user/auth-get-session/signed-in');
    mockApi().on(
        'GET',
        '/auth/get-session',
        gate
            ? async () => {
                  await gate;
                  return reply;
              }
            : reply,
    );
}

beforeEach(async () => {
    jest.clearAllMocks();
    // The session store keeps the cookie in memory between tests.
    await endSession();
});

describe('SessionGate', () => {
    it('sends a signed-out visitor to sign-in with the current path', async () => {
        await renderWithProviders(
            <SessionGate required fallback={<Text>checking</Text>}>
                <Text>private</Text>
            </SessionGate>,
        );

        await waitFor(() =>
            expect(mockRedirect).toHaveBeenCalledWith(
                '/sign-in?redirect=%2Fme%2Fsettings%3Ftab%3Dpassword',
            ),
        );
        expect(screen.queryByText('private')).toBeNull();
    });

    it('shows the fallback while the session is being checked', async () => {
        let release = () => {};
        await signIn(new Promise<void>(resolve => (release = resolve)));
        await renderWithProviders(
            <SessionGate required fallback={<Text>checking</Text>}>
                <Text>private</Text>
            </SessionGate>,
        );

        expect(screen.getByText('checking')).toBeOnTheScreen();
        expect(mockRedirect).not.toHaveBeenCalled();
        release();
        expect(await screen.findByText('private')).toBeOnTheScreen();
    });

    it('lets a signed-out visitor see a public route', async () => {
        await renderWithProviders(
            <SessionGate required={false}>
                <Text>public</Text>
            </SessionGate>,
        );

        expect(screen.getByText('public')).toBeOnTheScreen();
        expect(mockRedirect).not.toHaveBeenCalled();
    });
});

describe('SignedOutOnly', () => {
    it('sends a visitor signed in on arrival away', async () => {
        await signIn();
        await renderWithProviders(
            <SignedOutOnly>
                <Text>form</Text>
            </SignedOutOnly>,
        );

        await waitFor(() => expect(mockRedirect).toHaveBeenCalledWith('/'));
    });

    it('leaves the redirect to the form when the user signs in here', async () => {
        const { queryClient } = await renderWithProviders(
            <SignedOutOnly>
                <SessionProbe />
            </SignedOutOnly>,
        );
        // The first answer reached the screen: signed out.
        expect(await screen.findByText('signed out')).toBeOnTheScreen();

        await act(async () => {
            queryClient.setQueryData(userQueryKeys.me(), { id: '42' });
        });

        expect(await screen.findByText('signed in')).toBeOnTheScreen();
        expect(mockRedirect).not.toHaveBeenCalled();
    });
});
