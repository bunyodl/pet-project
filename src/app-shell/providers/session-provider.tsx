import { useQueryClient } from '@tanstack/react-query';
import { type ReactNode, useEffect } from 'react';

import { reportError } from '@/shared/lib/error-reporter';
import { clearPrivateData } from '@/shared/lib/session/clear-private-data';
import { onSessionEnded } from '@/shared/lib/session/session-store';

/** Clears the user's data whenever the session module says it ended. */
export function SessionProvider({ children }: { children: ReactNode }) {
    const queryClient = useQueryClient();

    useEffect(
        () =>
            onSessionEnded(() => {
                clearPrivateData(queryClient).catch(reportError);
            }),
        [queryClient],
    );

    return children;
}
