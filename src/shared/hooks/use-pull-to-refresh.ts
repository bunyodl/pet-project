import { useRef, useState } from 'react';

import { requireOnline } from '@/shared/lib/offline/require-online';

export function usePullToRefresh(...refetchers: Array<() => Promise<unknown>>) {
    const [refreshing, setRefreshing] = useState(false);
    const running = useRef(false);

    function onRefresh() {
        if (running.current || !requireOnline()) {
            return;
        }
        running.current = true;
        setRefreshing(true);
        Promise.allSettled(refetchers.map(refetch => refetch())).finally(() => {
            running.current = false;
            setRefreshing(false);
        });
    }

    return { refreshing, onRefresh };
}
