import { onlineManager, type QueryClient } from '@tanstack/react-query';
import { act, cleanup, fireEvent, screen } from '@testing-library/react-native';

import { EventsHubPage } from '@/views/events-hub';

import { eventQueryKeys } from '@/entities/event';

import { jsonFixture, type MockApi, mockApi } from '@/tests/mocks/mock-api';
import { renderWithProviders } from '@/tests/mocks/render-with-providers';

let queryClient: QueryClient | undefined;

async function renderHub() {
    const result = await renderWithProviders(<EventsHubPage />);
    queryClient = result.queryClient;
    return result;
}

function eventCalls(api: MockApi) {
    return api.callsTo('GET', '/events').map(call => call.url.searchParams);
}

function mockHubApi() {
    return mockApi()
        .on('GET', '/regions', jsonFixture('region/get-regions/all'))
        .on('GET', '/events', jsonFixture('event/get-events/scheduled'), {
            query: { status: 'scheduled' },
        })
        .on('GET', '/events', jsonFixture('event/get-events/finished'), {
            query: { status: 'finished' },
        });
}

describe('Events hub', () => {
    beforeEach(() => {
        jest.useFakeTimers();
    });

    // Inside the describe, so the screen unmounts before the global
    // afterEach puts the app back online.
    afterEach(async () => {
        await cleanup();
        queryClient?.clear();
        queryClient = undefined;
        jest.useRealTimers();
    });

    it('loads upcoming events first', async () => {
        const api = mockHubApi();
        await renderHub();

        expect(
            await screen.findByText('Predtest Cascade Cancel Event'),
        ).toBeOnTheScreen();
        const [first] = eventCalls(api);
        expect(first?.get('status')).toBe('scheduled');
        expect(first?.get('dateAsc')).toBe('true');
        expect(first?.get('limit')).toBe('10');
        expect(first?.get('offset')).toBe('0');
        expect(first?.has('regionId')).toBe(false);
        expect(first?.has('fullName')).toBe(false);
    });

    it('filters by mode and region', async () => {
        const api = mockHubApi();
        await renderHub();
        await screen.findByText('Predtest Cascade Cancel Event');

        await fireEvent.press(screen.getByText('Completed'));
        expect(await screen.findByText('Predtest Main Card')).toBeOnTheScreen();
        const completed = eventCalls(api).at(-1);
        expect(completed?.get('status')).toBe('finished');
        expect(completed?.get('dateAsc')).toBe('false');

        await fireEvent.press(await screen.findByText('USA'));
        await screen.findByText('Predtest Main Card');
        expect(eventCalls(api).at(-1)?.get('regionId')).toBe('2');
    });

    it('searches after 300 ms and keeps the text off the phone', async () => {
        const api = mockHubApi();
        await renderHub();
        await screen.findByText('Predtest Cascade Cancel Event');

        const input = screen.getByLabelText('Search');
        await fireEvent.changeText(input, 'Predtest');
        await act(() => jest.advanceTimersByTime(299));
        expect(eventCalls(api).some(call => call.has('fullName'))).toBe(false);

        await act(() => jest.advanceTimersByTime(1));
        await screen.findByText('Predtest Cascade Cancel Event');
        expect(eventCalls(api).at(-1)?.get('fullName')).toBe('Predtest');
        expect(screen.getByLabelText('Search').props.value).toBe('Predtest');

        const cache = queryClient?.getQueryCache();
        const searched = cache?.find({
            queryKey: eventQueryKeys.infiniteList({
                status: 'scheduled',
                fullName: 'Predtest',
                dateAsc: true,
            }),
        });
        const plain = cache?.find({
            queryKey: eventQueryKeys.infiniteList({
                status: 'scheduled',
                dateAsc: true,
            }),
        });
        expect(searched?.meta?.persist).toBe(false);
        expect(plain).toBeDefined();
        expect(plain?.meta?.persist).not.toBe(false);
    });

    it('shows the error and tries again', async () => {
        const api = mockHubApi().on('GET', '/events', 'network-error');
        await renderHub();

        expect(
            await screen.findByText('Unable to load events'),
        ).toBeOnTheScreen();
        expect(eventCalls(api)).toHaveLength(1);

        api.on('GET', '/events', jsonFixture('event/get-events/scheduled'));
        await fireEvent.press(screen.getByText('Try again'));

        expect(
            await screen.findByText('Predtest Cascade Cancel Event'),
        ).toBeOnTheScreen();
        expect(eventCalls(api)).toHaveLength(2);
    });

    it('says it is offline when nothing is saved', async () => {
        mockHubApi();
        onlineManager.setOnline(false);
        await renderHub();

        expect(
            await screen.findByText('Unable to load events'),
        ).toBeOnTheScreen();
        expect(
            screen.getByText(
                "You're offline. Connect to the internet and try again.",
            ),
        ).toBeOnTheScreen();
        expect(screen.queryByText('No results.')).not.toBeOnTheScreen();
    });
});
