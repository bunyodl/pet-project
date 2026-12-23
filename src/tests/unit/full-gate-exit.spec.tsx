import { router, Stack } from 'expo-router';
import { act, renderRouter, screen } from 'expo-router/testing-library';
import { Text } from 'react-native';

import { enabledFeatures } from '@/shared/config/feature-flags/enabled-features';

import FullLayout from '../../../app/(full)/_layout';

function StackLayout() {
    return <Stack screenOptions={{ headerShown: false }} />;
}

const ROUTES = {
    _layout: { default: StackLayout, unstable_settings: { anchor: '(site)' } },
    '(site)/_layout': { default: StackLayout, unstable_settings: { anchor: 'index' } },
    '(site)/index': () => <Text>Home</Text>,
    '(site)/events-hub': () => <Text>Events</Text>,
    '(full)/_layout': FullLayout,
    '(full)/search': () => <Text>Search</Text>,
    '(full)/penalty/intro': () => <Text>Penalty</Text>,
};

beforeEach(() => {
    jest.replaceProperty(enabledFeatures, 'search', true);
    jest.replaceProperty(enabledFeatures, 'penalties', false);
});

afterEach(() => jest.restoreAllMocks());

describe('(full) screen with its flag off', () => {
    it('opens Home from a cold link, not the first open screen', async () => {
        const result = await renderRouter(ROUTES, { initialUrl: '/penalty/intro' });

        expect(result.getPathname()).toBe('/');
        expect(screen.getByText('Home')).toBeOnTheScreen();
        expect(screen.queryByText('Search')).toBeNull();
    });

    it('goes back to the screen it was opened from', async () => {
        const result = await renderRouter(ROUTES, { initialUrl: '/events-hub' });
        await act(() => router.push('/penalty/intro'));

        expect(result.getPathname()).toBe('/events-hub');
        expect(screen.getByText('Events')).toBeOnTheScreen();
    });

    it('opens the screen when its flag is on', async () => {
        jest.replaceProperty(enabledFeatures, 'penalties', true);
        const result = await renderRouter(ROUTES, { initialUrl: '/penalty/intro' });

        expect(result.getPathname()).toBe('/penalty/intro');
        expect(screen.getByText('Penalty')).toBeOnTheScreen();
    });
});
