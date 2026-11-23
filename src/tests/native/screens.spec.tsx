import { act, screen } from '@testing-library/react-native';
import { renderRouter } from 'expo-router/testing-library';

import { SESSION_COOKIE_NAME } from '@/shared/lib/session/session-cookie';
import { setSessionCookie } from '@/shared/lib/session/session-store';

import { jsonFixture, mockApi } from '@/tests/mocks/mock-api';
import { loadAllRoutes, routeUrls } from './route-screens';

// expo-router's testing library swaps Reanimated for its mock; the check
// needs the real one, with the worklets fix jest.setup.ts applies.
jest.dontMock('react-native-reanimated');
jest.doMock('react-native-worklets', () => ({
    ...jest.requireActual('react-native-worklets'),
    getUIRuntimeHolder: () => undefined,
}));

jest.mock('expo-font', () => ({
    ...jest.requireActual('expo-font'),
    useFonts: () => [true, null],
}));

// Console messages that are understood and harmless, per route. Anything
// else fails.
interface Noise {
    route: string;
    pattern: RegExp;
    reason: string;
}
const ALLOWED_NOISE: Noise[] = [
    {
        route: '/dev/assets',
        pattern: /"\.\d+" is not a valid number or percentage string/,
        reason: 'svgr gradient stops write offset=".208"; react-native-svg warns. Dev gallery lists every asset; not fixed here',
    },
    {
        route: '/dev/assets',
        pattern: /Encountered two children with the same key/,
        reason: 'two gallery cells share a name. Dev gallery only; not fixed here',
    },
    {
        route: '/dev/kit-actions',
        pattern: /Uniwind - We couldn't find your variable --color-primary/,
        reason: 'Jest replaces global.css with an empty stub, so no CSS variable exists to look up',
    },
];

// Lists the other dev routes with Metro's require.context, which Jest lacks.
const SKIPPED_ROUTES = ['/dev'];

const ERROR_SCREEN_TEXT = 'Application error: a client-side exception';
const PRIVATE_PREFIX = '/me';

async function openSignedIn() {
    await setSessionCookie(`${SESSION_COOKIE_NAME}=fake-token.fake-signature`);
    mockApi().on(
        'GET',
        '/auth/get-session',
        jsonFixture('user/auth-get-session/signed-in'),
    );
}

function isAllowed(url: string, message: string) {
    return ALLOWED_NOISE.some(
        ({ route, pattern }) => route === url && pattern.test(message),
    );
}

const reanimatedErrors = () =>
    (globalThis as { nativeCssErrors?: string[] }).nativeCssErrors ?? [];

const COLD_START_MS = 600_000;

describe('native render of every route', () => {
    // The first test loads and compiles the whole app, which can take
    // minutes with a cold cache; so it must not count against one screen.
    beforeAll(() => {
        loadAllRoutes();
    }, COLD_START_MS);

    it.each(routeUrls().filter(url => !SKIPPED_ROUTES.includes(url)))(
        '%s',
        async url => {
            const messages: string[] = [];
            const record =
                (level: string) =>
                (...args: unknown[]) => {
                    messages.push(
                        `console.${level}: ${args.map(String).join(' ')}`,
                    );
                };
            jest.spyOn(console, 'error').mockImplementation(record('error'));
            jest.spyOn(console, 'warn').mockImplementation(record('warn'));
            reanimatedErrors().length = 0;

            if (url.startsWith(PRIVATE_PREFIX)) await openSignedIn();
            await renderRouter('app', { initialUrl: url });
            await act(() => jest.advanceTimersByTimeAsync(2000));

            expect({
                reanimated: reanimatedErrors(),
                errorScreen: screen.queryByText(ERROR_SCREEN_TEXT, {
                    exact: false,
                })
                    ? 'the error screen is showing'
                    : null,
                console: messages.filter(message => !isAllowed(url, message)),
            }).toEqual({ reanimated: [], errorScreen: null, console: [] });
        },
    );
});
