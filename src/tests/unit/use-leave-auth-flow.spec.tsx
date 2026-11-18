import { router, Stack, useLocalSearchParams } from 'expo-router';
import {
    act,
    fireEvent,
    type RenderRouterResult,
    renderRouter,
    screen,
} from 'expo-router/testing-library';
import { Text } from 'react-native';

import { useLeaveAuthFlow } from '@/entities/user';

function StackLayout() {
    return <Stack screenOptions={{ headerShown: false }} />;
}

function EventScreen() {
    const params = useLocalSearchParams();
    return <Text testID="event-params">{JSON.stringify(params)}</Text>;
}

function SignInScreen() {
    const { redirect } = useLocalSearchParams<{ redirect: string }>();
    const leaveAuthFlow = useLeaveAuthFlow();
    return <Text onPress={() => leaveAuthFlow(redirect)}>Leave</Text>;
}

// The shell's nesting: root stack, `(site)` stack, `(auth)` stack.
const ROUTES = {
    _layout: StackLayout,
    '(site)/_layout': StackLayout,
    '(site)/index': () => <Text>Home</Text>,
    '(site)/events/[eventSlug]': EventScreen,
    '(site)/me/index': () => <Text>Profile</Text>,
    '(site)/me/settings': () => <Text>Account Settings</Text>,
    '(auth)/_layout': StackLayout,
    '(auth)/sign-in': SignInScreen,
    '(auth)/sign-up': () => <Text>Sign up</Text>,
};

interface StateNode {
    routes: { key: string; name: string; state?: StateNode }[];
}

/** Every screen in the history, bottom to top, as `name` and route key. */
function historyOf(result: RenderRouterResult) {
    const screens: { name: string; key: string }[] = [];
    const walk = (state: StateNode) => {
        for (const route of state.routes) {
            if (route.state) walk(route.state);
            else screens.push({ name: route.name, key: route.key });
        }
    };
    walk(result.getRouterState() as unknown as StateNode);
    return screens;
}

const names = (result: RenderRouterResult) =>
    historyOf(result).map(entry => entry.name);

async function openAt(initialUrl: string, signInUrl?: string) {
    const result = await renderRouter(ROUTES, { initialUrl });
    if (signInUrl) await act(() => router.push(signInUrl));
    return result;
}

async function leave() {
    await fireEvent.press(screen.getByText('Leave'));
}

describe('useLeaveAuthFlow', () => {
    it('returns to the screen the visitor came from, not a copy', async () => {
        const result = await openAt(
            '/events/ufc-300',
            '/sign-in?redirect=%2Fevents%2Fufc-300',
        );
        const eventKey = historyOf(result)[0]?.key;

        await leave();

        expect(result.getPathname()).toBe('/events/ufc-300');
        expect(historyOf(result)).toEqual([
            { name: 'events/[eventSlug]', key: eventKey },
        ]);
    });

    it('opens a new target above the screen below sign-in', async () => {
        const result = await openAt('/', '/sign-in?redirect=%2Fme');

        await leave();

        expect(result.getPathname()).toBe('/me');
        expect(names(result)).toEqual(['index', 'me/index']);
        await act(() => router.back());
        expect(result.getPathname()).toBe('/');
    });

    it('replaces a sign-in opened by a link', async () => {
        const result = await openAt('/sign-in?redirect=%2F');

        await leave();

        expect(result.getPathname()).toBe('/');
        expect(names(result)).toEqual(['index']);
    });

    it('gives the screen on the stack the new query', async () => {
        const result = await openAt(
            '/events/ufc-300',
            '/sign-in?redirect=%2Fevents%2Fufc-300%3Fprediction_mode%3Dtrue',
        );

        await leave();

        expect(result.getPathname()).toBe('/events/ufc-300');
        expect(
            JSON.parse(screen.getByTestId('event-params').props.children),
        ).toEqual({ eventSlug: 'ufc-300', prediction_mode: 'true' });
        expect(names(result)).toEqual(['events/[eventSlug]']);
    });

    it('keeps the query of a new target', async () => {
        const result = await openAt(
            '/',
            '/sign-in?redirect=%2Fme%2Fsettings%3Ftab%3Dpassword',
        );

        await leave();

        expect(result.getPathname()).toBe('/me/settings');
        expect(result.getSearchParams()).toEqual({ tab: 'password' });
        expect(names(result)).toEqual(['index', 'me/settings']);
        await act(() => router.back());
        expect(result.getPathname()).toBe('/');
    });
});
