import type { ReactNode } from 'react';

import type { SearchResultEntity } from './search-result-entity.type';
import type { TabValue } from './search-tab.type';

export interface InfiniteQueryState {
    data: SearchResultEntity[];
    isLoading: boolean;
    isFetchingNextPage: boolean;
    hasNextPage: boolean;
    fetchNextPage: () => void;
}

export interface SearchResultsPopoverProps {
    fighters: InfiniteQueryState;
    organizations: InfiniteQueryState;
    events: InfiniteQueryState;
    activeTab: TabValue;
    onActiveTabChange: (tab: TabValue) => void;
    isOpen: boolean;
    onOpenChange: (open: boolean) => void;
    hasSearchQuery?: boolean;
    children: ReactNode;
}
