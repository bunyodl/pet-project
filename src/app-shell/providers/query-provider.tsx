import { PersistQueryClientProvider } from '@tanstack/react-query-persist-client';
import type { ReactNode } from 'react';

import { startFocusManager } from '@/shared/lib/offline/focus-manager';
import { startOnlineManager } from '@/shared/lib/offline/online-manager';
import { queryPersistOptions } from '@/shared/lib/offline/query-persistence';
import { dropStaleSession } from '@/shared/lib/session/drop-stale-session';
import { getQueryClient } from '@/shared/utils/query-client';

// Both listen for the life of the app.
startOnlineManager();
startFocusManager();

export function QueryProvider({ children }: { children: ReactNode }) {
    const queryClient = getQueryClient();

    return (
        <PersistQueryClientProvider
            client={queryClient}
            persistOptions={queryPersistOptions}
            onSuccess={() => dropStaleSession(queryClient)}
            onError={() => dropStaleSession(queryClient)}
        >
            {children}
        </PersistQueryClientProvider>
    );
}
