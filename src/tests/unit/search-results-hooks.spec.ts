import { act, waitFor } from '@testing-library/react-native';

import {
    useInfiniteEvents,
    useInfiniteFighters,
    useInfiniteOrganizations,
} from '@/features/search-results';
import { formatCompactDateTime } from '@/features/search-results/lib/date-formatters';

import { eventQueryKeys, type GetEventsResponse } from '@/entities/event';
import { fighterQueryKeys, type GetFightersResponse } from '@/entities/fighter';
import {
    type GetOrganizationsResponse,
    organizationQueryKeys,
} from '@/entities/organization';

import { initialsFormatter } from '@/shared/lib/strings/initials-formatter';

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
        const { fighters } =
            fixture<Envelope<GetFightersResponse>>(FIGHTERS).data;
        expect(result.current.data).toEqual(
            fighters.map(fighter => ({
                id: fighter.id,
                slug: fighter.slug,
                title: fighter.fullName,
                subtitle: fighter.nickname,
                initials: initialsFormatter(fighter.fullName),
                link: `/fighters/${fighter.slug}`,
                imageUrl: fighter.profilePicURI ?? '',
            })),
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
        expect(result.current.data).toEqual(
            organizations.map(org => ({
                id: org.id,
                slug: org.slug,
                title: org.fullName,
                subtitle: org.alias,
                initials: initialsFormatter(org.fullName),
                link: `/organizations/${org.slug}`,
                imageUrl: org.logoURI ?? '',
            })),
        );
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

    it('searches events by full name and shows their date', async () => {
        const { result, queryClient } = await renderHookWithProviders(() =>
            useInfiniteEvents({ searchQuery: 'Chimaev' }),
        );

        await waitFor(() => expect(result.current.isLoading).toBe(false));
        expect(query(0, '/events')).toEqual({
            fullName: 'Chimaev',
            limit: '10',
            offset: '0',
        });
        const { events } = fixture<Envelope<GetEventsResponse>>(EVENTS).data;
        expect(result.current.data).toEqual(
            events.map(event => ({
                id: event.id,
                slug: event.slug,
                title: event.name,
                subtitle: formatCompactDateTime(event.date, event.time),
                initials: initialsFormatter(event.fullName),
                link: `/events/${event.slug}`,
                imageUrl: event.posterURI ?? event.bannerURI ?? '',
            })),
        );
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
