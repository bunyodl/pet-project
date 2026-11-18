import { useLocalSearchParams } from 'expo-router';
import { useCallback } from 'react';

import { PICKS_TABS, type UserPicksStatus } from '@/entities/prediction';

import { useUpdateSearchParam } from '@/shared/hooks/use-update-search-params';

import type { PicksCounts } from '../../ui/profile-picks-tab-nav';

function isUserPicksStatus(value: string): value is UserPicksStatus {
    return PICKS_TABS.some(tab => tab.value === value);
}

export function normalizeTab(tab: string | undefined): UserPicksStatus {
    return tab && isUserPicksStatus(tab) ? tab : 'active';
}

export function useProfilePicksTab(): {
    activeTab: UserPicksStatus;
    setActiveTab: (tab: UserPicksStatus) => void;
    picksCounts: PicksCounts | undefined;
} {
    const { tab } = useLocalSearchParams<{ tab?: string | string[] }>();
    const updateSearchParam = useUpdateSearchParam();
    const activeTab = normalizeTab(Array.isArray(tab) ? tab[0] : tab);

    const setActiveTab = useCallback(
        (next: UserPicksStatus) => {
            updateSearchParam('tab', next);
        },
        [updateSearchParam],
    );

    // Milestone 3 (GM-308) returns the real counts.
    return { activeTab, setActiveTab, picksCounts: undefined };
}
