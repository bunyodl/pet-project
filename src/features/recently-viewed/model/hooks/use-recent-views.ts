import { useSyncExternalStore } from 'react';

import {
    clearRecentViews,
    getRecentViews,
    subscribeRecentViews,
} from '../recent-views-store';

export function useRecentViews() {
    const views = useSyncExternalStore(
        subscribeRecentViews,
        getRecentViews,
        getRecentViews,
    );

    return { views, clear: () => void clearRecentViews() };
}
