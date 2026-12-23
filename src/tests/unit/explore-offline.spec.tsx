import { onlineManager } from '@tanstack/react-query';
import { act, waitFor } from '@testing-library/react-native';

import { useExploreEvents } from '@/widgets/explore-events-list/model/hooks/use-explore-events';
import { useExploreFighters } from '@/widgets/explore-fighters-list/model/hooks/use-explore-fighters';
import { useExploreOrganizations } from '@/widgets/explore-organizations-list/model/hooks/use-explore-organizations';

import { useSearchResults } from '@/features/search-results/model/hooks/use-search-results';

import { userQueryKeys } from '@/shared/lib/user-query-keys';
import { NEEDS_CONNECTION_MESSAGE } from '@/shared/ui/offline-disabled-button';
import { showToast } from '@/shared/ui/show-toast';

import { jsonFixture, type MockApi, mockApi } from '@/tests/mocks/mock-api';
import {
    createTestQueryClient,
    renderHookWithProviders,
} from '@/tests/mocks/render-with-providers';

jest.mock('@/shared/ui/show-toast', () => ({ showToast: jest.fn() }));

let api: MockApi;

beforeEach(() => {
    api = mockApi()
        .on('GET', '/fighters', jsonFixture('fighter/get-fighters/search'))
        .on('GET', '/organizations', jsonFixture('organization/get-organizations/list'))
        .on('GET', '/events', jsonFixture('event/get-events/scheduled'));
});

interface ListState {
    items: unknown[];
    isLoading: boolean;
    errorMessage: string | null;
    offline: boolean;
    retry: () => void;
}

const LISTS: Record<
    'fighters' | 'organizations' | 'events',
    { path: string; use: () => ListState }
> = {
    fighters: { path: '/fighters', use: () => useExploreFighters('all') },
    organizations: { path: '/organizations', use: useExploreOrganizations },
    events: { path: '/events', use: () => useExploreEvents('all') },
};

function renderList(name: keyof typeof LISTS) {
    const queryClient = createTestQueryClient();
    queryClient.setQueryData(userQueryKeys.me(), null);
    return renderHookWithProviders<ListState, unknown>(LISTS[name].use, { queryClient });
}

describe.each(Object.keys(LISTS) as (keyof typeof LISTS)[])('Explore %s offline', name => {
    it('shows the offline state, not an error, with nothing saved', async () => {
        onlineManager.setOnline(false);
        const { result } = await renderList(name);

        await waitFor(() => expect(result.current.offline).toBe(true));
        expect(result.current.errorMessage).toBeNull();
        expect(result.current.isLoading).toBe(false);
        expect(result.current.items).toEqual([]);
    });

    it('Try Again offline sends nothing and says a connection is needed', async () => {
        onlineManager.setOnline(false);
        const { result } = await renderList(name);
        await waitFor(() => expect(result.current.offline).toBe(true));

        await act(async () => result.current.retry());

        expect(api.callsTo('GET', LISTS[name].path)).toHaveLength(0);
        expect(showToast).toHaveBeenCalledWith(
            expect.objectContaining({ message: NEEDS_CONNECTION_MESSAGE }),
        );
    });

    it('loads by itself once back online', async () => {
        onlineManager.setOnline(false);
        const { result } = await renderList(name);
        await waitFor(() => expect(result.current.offline).toBe(true));

        await act(async () => onlineManager.setOnline(true));

        await waitFor(() => expect(result.current.items.length).toBeGreaterThan(0));
        expect(result.current.offline).toBe(false);
    });

    it('shows the error banner when the server fails while online', async () => {
        api.on('GET', LISTS[name].path, { status: 500 });
        const { result } = await renderList(name);

        await waitFor(() => expect(result.current.errorMessage).not.toBeNull());
        expect(result.current.offline).toBe(false);
    });
});

describe('Search offline', () => {
    it('Try Again offline sends nothing and says a connection is needed', async () => {
        onlineManager.setOnline(false);
        const { result } = await renderHookWithProviders(() =>
            useSearchResults({ query: 'Chimaev', scope: 'all' }),
        );

        await act(async () => result.current.retry());

        expect(api.calls).toHaveLength(0);
        expect(showToast).toHaveBeenCalledWith(
            expect.objectContaining({ message: NEEDS_CONNECTION_MESSAGE }),
        );
    });
});
