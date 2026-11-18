import { act, renderHook } from '@testing-library/react-native';

import { useEventsHubFilters } from '@/widgets/event-hub-table/model/use-events-hub-filters';

describe('useEventsHubFilters', () => {
    beforeEach(() => {
        jest.useFakeTimers();
    });

    afterEach(() => {
        jest.useRealTimers();
    });

    it('starts on upcoming, all regions, no search', async () => {
        const { result } = await renderHook(() => useEventsHubFilters());

        expect(result.current.mode).toBe('upcoming');
        expect(result.current.regionId).toBe('all');
        expect(result.current.search).toBe('');
        expect(result.current.searchQuery).toBeNull();
    });

    it('changes mode and region at once', async () => {
        const { result } = await renderHook(() => useEventsHubFilters());

        await act(() => {
            result.current.setMode('completed');
            result.current.setRegionId('8');
        });

        expect(result.current.mode).toBe('completed');
        expect(result.current.regionId).toBe('8');
    });

    it('sends typed text as the query after 300 ms', async () => {
        const { result } = await renderHook(() => useEventsHubFilters());

        await act(() => result.current.setSearch('UFC'));
        expect(result.current.search).toBe('UFC');

        await act(() => jest.advanceTimersByTime(299));
        expect(result.current.searchQuery).toBeNull();

        await act(() => jest.advanceTimersByTime(1));
        expect(result.current.searchQuery).toBe('UFC');

        await act(() => result.current.setSearch(''));
        expect(result.current.searchQuery).toBe('UFC');

        await act(() => jest.advanceTimersByTime(300));
        expect(result.current.searchQuery).toBeNull();
    });
});
