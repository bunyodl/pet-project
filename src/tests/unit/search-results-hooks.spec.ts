import { act, waitFor } from '@testing-library/react-native';

import {
    useInfiniteEvents,
    useInfiniteFighters,
    useInfiniteOrganizations,
} from '@/features/search-results/model/hooks/use-infinite-search';

import { eventQueryKeys } from '@/entities/event';
import { fighterQueryKeys } from '@/entities/fighter';
import { organizationQueryKeys } from '@/entities/organization';
import type { GetOrganizationsResponse } from '@/entities/organization/api/contracts/get-organizations.contract';

import { type Envelope, fixture } from '@/tests/mocks/fixtures';
import { jsonFixture, type MockApi, mockApi } from '@/tests/mocks/mock-api';
import { renderHookWithProviders } from '@/tests/mocks/render-with-providers';

const FIGHTERS = 'fighter/get-fighters/search';
const ORGANIZATIONS = 'organization/get-organizations/list';
const EVENTS = 'event/get-events/search-fullname';

let api: MockApi;

beforeEach(() => {
    api = mockApi()
        .on('GET', '/fighters', jsonFixture(FIGHTERS))
        .on('GET', '/organizations', jsonFixture(ORGANIZATIONS))
        .on('GET', '/events', jsonFixture(EVENTS));
});

function query(index: number, path: string) {
    const call = api.callsTo('GET', path)[index];
    return Object.fromEntries(call?.url.searchParams ?? []);
}

describe('search results hooks', () => {
    it('sends nothing below two characters or when disabled', async () => {
        const searches = [
            { searchQuery: '' },
            { searchQuery: 'a' },
            { searchQuery: '  a  ' },
            { searchQuery: 'Chimaev', enabled: false },
        ];
        for (const options of searches) {
            await renderHookWithProviders(() => {
                useInfiniteFighters(options);
                useInfiniteOrganizations(options);
                useInfiniteEvents(options);
            });
        }

        await act(async () => {});
        expect(api.calls).toHaveLength(0);
    });

    it('searches fighters by name and nickname and maps the rows', async () => {
        const { result, queryClient } = await renderHookWithProviders(() =>
            useInfiniteFighters({
                searchQuery: '  Chimaev ',
                initialPageSize: 10,
                pageSize: 5,
            }),
        );

        await waitFor(() => expect(result.current.isLoading).toBe(false));
        expect(query(0, '/fighters')).toEqual({
            name: 'Chimaev',
            nickname: 'Chimaev',
            limit: '10',
            offset: '0',
        });
        expect(result.current.data.map(row => row.title)).toEqual([
            'Abdullakh Chimaev',
            'Khamzat Chimaev',
        ]);
        expect(result.current.data.map(row => row.subtitle)).toEqual([
            'Lightweight',
            '“Borz”',
        ]);
        expect(result.current.data[1]?.link).toBe(
            '/fighters/khamzat-chimaev-76318',
        );
        const cached = queryClient
            .getQueryCache()
            .find({ queryKey: fighterQueryKeys.search('Chimaev') });
        expect(cached?.meta?.persist).toBe(false);
    });

    // The fighter recording holds every match (2 of 2), so paging runs on
    // the organization recording (3 of 7939).
    it('searches organizations by name and alias, page by page', async () => {
        const { result, queryClient } = await renderHookWithProviders(() =>
            useInfiniteOrganizations({
                searchQuery: 'UFC',
                initialPageSize: 10,
                pageSize: 5,
            }),
        );

        await waitFor(() => expect(result.current.isLoading).toBe(false));
        expect(query(0, '/organizations')).toEqual({
            name: 'UFC',
            alias: 'UFC',
            limit: '10',
            offset: '0',
        });
        const { organizations } =
            fixture<Envelope<GetOrganizationsResponse>>(ORGANIZATIONS).data;
        expect(result.current.data[1]).toMatchObject({
            title: 'Absolute Championship Akhmat',
            subtitle: 'Russia',
            link: '/organizations/absolute-championship-akhmat-2',
        });
        expect(result.current.hasNextPage).toBe(true);

        await act(() => result.current.fetchNextPage());

        await waitFor(() =>
            expect(result.current.isFetchingNextPage).toBe(false),
        );
        expect(query(1, '/organizations')).toMatchObject({
            limit: '5',
            offset: String(organizations.length),
        });
        const cached = queryClient
            .getQueryCache()
            .find({ queryKey: organizationQueryKeys.search('UFC') });
        expect(cached?.meta?.persist).toBe(false);
    });

    it('searches events by full name and maps the date tile', async () => {
        const { result, queryClient } = await renderHookWithProviders(() =>
            useInfiniteEvents({ searchQuery: 'Chimaev' }),
        );

        await waitFor(() => expect(result.current.isLoading).toBe(false));
        expect(query(0, '/events')).toEqual({
            fullName: 'Chimaev',
            limit: '10',
            offset: '0',
        });
        expect(result.current.data[1]).toMatchObject({
            title: 'UFC 271: Adesanya vs. Whittaker 2',
            subtitle: 'Results · Houston, Texas, United States',
            month: 'FEB',
            day: '12',
            link: '/events/ufc-271-adesanya-vs-whittaker-2-24694',
        });
        const cached = queryClient
            .getQueryCache()
            .find({ queryKey: eventQueryKeys.search('Chimaev') });
        expect(cached?.meta?.persist).toBe(false);
    });

    it('ends in error when the API answers with an error envelope', async () => {
        // No failed fighter search is recorded; this is a recorded failed
        // list request (400).
        api.on(
            'GET',
            '/fighters',
            jsonFixture('organization/get-organization-events/error-no-status'),
        );
        const { result } = await renderHookWithProviders(() =>
            useInfiniteFighters({ searchQuery: 'Chimaev' }),
        );

        await waitFor(() => expect(result.current.error).not.toBeNull());
        expect(result.current.error?.message).toBe('Bad Request');
        expect(result.current.data).toEqual([]);
    });
});
