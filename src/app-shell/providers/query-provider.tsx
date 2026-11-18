import { PersistQueryClientProvider } from '@tanstack/react-query-persist-client';
import { type ReactNode, useEffect } from 'react';

import { startFocusManager } from '@/shared/lib/offline/focus-manager';
import { startOnlineManager } from '@/shared/lib/offline/online-manager';
import { queryPersistOptions } from '@/shared/lib/offline/query-persistence';
import { getQueryClient } from '@/shared/utils/query-client';

export function QueryProvider({ children }: { children: ReactNode }) {
    useEffect(() => {
        startOnlineManager();
        return startFocusManager();
    }, []);

    return (
        <PersistQueryClientProvider
            client={getQueryClient()}
            persistOptions={queryPersistOptions}
        >
            {children}
        </PersistQueryClientProvider>
    );
}
