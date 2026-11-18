import { useState } from 'react';

import { useDebounce } from '@/shared/hooks/use-debounce';

export type EventsHubMode = 'upcoming' | 'completed';

export interface EventsHubFilters {
    mode: EventsHubMode;
    setMode: (mode: EventsHubMode) => void;
    regionId: string;
    setRegionId: (regionId: string) => void;
    search: string;
    setSearch: (text: string) => void;
    searchQuery: string | null;
}

// Web keeps these in the URL (`mode`, `regionId`, `q`); nothing links to a
// pre-filtered hub, so the app holds them as screen state (R48).
export function useEventsHubFilters(): EventsHubFilters {
    const [mode, setMode] = useState<EventsHubMode>('upcoming');
    const [regionId, setRegionId] = useState('all');
    const [search, setSearch] = useState('');
    const debouncedSearch = useDebounce(search, 300);

    return {
        mode,
        setMode,
        regionId,
        setRegionId,
        search,
        setSearch,
        // Web drops the `q` param for empty text; the text is not trimmed.
        searchQuery: debouncedSearch === '' ? null : debouncedSearch,
    };
}
