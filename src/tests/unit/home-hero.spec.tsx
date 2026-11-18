import { QueryClientProvider } from '@tanstack/react-query';
import { render } from '@testing-library/react-native';
import { router, Stack } from 'expo-router';
import {
    act,
    fireEvent,
    renderRouter,
    screen,
} from 'expo-router/testing-library';
import { createRef } from 'react';
import { Text, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { OverlayProvider } from '@/app-shell/providers/overlay-provider';

import { Hero } from '@/widgets/home-hero';

import { jsonFixture, type MockApi, mockApi } from '@/tests/mocks/mock-api';
import { createTestQueryClient } from '@/tests/mocks/render-with-providers';

const METRICS = {
    frame: { x: 0, y: 0, width: 390, height: 844 },
    insets: { top: 47, right: 0, bottom: 34, left: 0 },
};

let api: MockApi;

// The panel is placed from the search box's window frame.
async function stubMeasure() {
    const ref = createRef<React.ComponentRef<typeof View>>();
    await render(<View ref={ref} />);
    jest.spyOn(
        Object.getPrototypeOf(ref.current),
        'measure',
    ).mockImplementation(
        // biome-ignore lint/suspicious/noExplicitAny: native callback
        ((callback: any) => callback(0, 0, 342, 56, 24, 300)) as never,
    );
}

async function renderHero() {
    const queryClient = createTestQueryClient();
    return await renderRouter(
        {
            _layout: () => (
                <QueryClientProvider client={queryClient}>
                    <SafeAreaProvider initialMetrics={METRICS}>
                        <OverlayProvider>
                            <Stack screenOptions={{ headerShown: false }} />
                        </OverlayProvider>
                    </SafeAreaProvider>
                </QueryClientProvider>
            ),
            index: Hero,
            'fighters/[fighterSlug]': () => <Text>Fighter screen</Text>,
        },
        { initialUrl: '/' },
    );
}

const PLACEHOLDER = 'Search fighters, organizations, or events';

beforeAll(stubMeasure);

beforeEach(() => {
    jest.useFakeTimers();
    api = mockApi()
        .on('GET', '/fighters', jsonFixture('fighter/get-fighters/search'))
        .on(
            'GET',
            '/organizations',
            jsonFixture('organization/get-organizations/list'),
        );
});

describe('home hero search', () => {
    it('searches fighters after the pause, then organizations', async () => {
        await renderHero();
        const input = await screen.findByPlaceholderText(PLACEHOLDER);

        await fireEvent.changeText(input, 'C');
        expect(screen.queryByText('Fighters')).toBeNull();

        await fireEvent.changeText(input, 'Ch');
        expect(await screen.findByText('Fighters')).toBeTruthy();
        expect(screen.getByText('Organizations')).toBeTruthy();
        expect(screen.getByText('Events')).toBeTruthy();
        expect(api.calls).toHaveLength(0);

        await act(() => jest.advanceTimersByTimeAsync(700));
        const calls = api.callsTo('GET', '/fighters');
        expect(calls).toHaveLength(1);
        const params = Object.fromEntries(calls[0]?.url.searchParams ?? []);
        expect(params).toMatchObject({
            name: 'Ch',
            nickname: 'Ch',
            limit: '10',
            offset: '0',
        });
        expect(
            (await screen.findAllByText('Khamzat Chimaev')).length,
        ).toBeGreaterThan(0);
        expect(api.callsTo('GET', '/organizations')).toHaveLength(0);
        expect(api.callsTo('GET', '/events')).toHaveLength(0);

        await fireEvent.press(screen.getByText('Organizations'));
        await act(() => jest.advanceTimersByTimeAsync(0));
        const orgs = api.callsTo('GET', '/organizations');
        expect(orgs).toHaveLength(1);
        expect(
            Object.fromEntries(orgs[0]?.url.searchParams ?? []),
        ).toMatchObject({ name: 'Ch', alias: 'Ch', limit: '10', offset: '0' });

        await fireEvent.press(screen.getByText('Fighters'));
        const link = (
            await screen.findAllByRole('link', {
                name: 'Khamzat Chimaev',
            })
        )[0];
        if (!link) throw new Error('no result link');
        await fireEvent.press(link);
        expect(await screen.findByText('Fighter screen')).toBeTruthy();
        // Back on the hero the panel is closed and the text stays
        await act(() => router.back());
        expect(screen.queryByText('Organizations')).toBeNull();
        expect(screen.getByDisplayValue('Ch')).toBeTruthy();
    });

    it('shows the empty message when the search fails', async () => {
        api.on('GET', '/fighters', { status: 500, json: {} });
        await renderHero();
        await fireEvent.changeText(
            await screen.findByPlaceholderText(PLACEHOLDER),
            'Ch',
        );
        await act(() => jest.advanceTimersByTimeAsync(700));
        expect(await screen.findByText('No fighters found')).toBeTruthy();
    });
});
