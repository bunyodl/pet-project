import { PersistQueryClientProvider } from '@tanstack/react-query-persist-client';
import type { ReactNode } from 'react';

import { dropStaleSession } from '@/app-shell/providers/drop-stale-session';
import { startFocusManager } from '@/app-shell/providers/focus-manager';
import { startOnlineManager } from '@/app-shell/providers/online-manager';

import { getQueryClient } from '@/shared/api/query-client';
import { queryPersistOptions } from '@/shared/lib/offline/query-persistence';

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
