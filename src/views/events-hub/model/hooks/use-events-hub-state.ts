import { useState } from 'react';

import type { FilterSheetValue } from '@/widgets/events-filter-sheet';
import type { HubTab } from '@/widgets/events-hub-list';
import { useScheduledEvents } from '@/widgets/events-hub-list';

const NO_SHEET_FILTERS: FilterSheetValue = {
    sort: 'soonest',
    organizationId: null,
    regionId: null,
};

export function useEventsHubState() {
    const [pickedTab, setPickedTab] = useState<HubTab | null>(null);
    const [category, setCategory] = useState('all');
    const [sheetFilters, setSheetFilters] = useState(NO_SHEET_FILTERS);
    const [sheetOpen, setSheetOpen] = useState(false);

    const filters = { category, ...sheetFilters };
    const liveNow = useScheduledEvents(filters).liveEvents.length > 0;
    const tab = pickedTab ?? (liveNow ? 'live' : 'upcoming');

    return {
        tab,
        setTab: setPickedTab,
        category,
        setCategory,
        filters,
        sheetFilters,
        setSheetFilters,
        sheetOpen,
        setSheetOpen,
        liveNow,
    };
}
