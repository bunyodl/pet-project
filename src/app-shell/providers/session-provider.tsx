import { useIsRestoring, useQueryClient } from '@tanstack/react-query';
import { type ReactNode, useEffect } from 'react';

import { reportError } from '@/shared/lib/error-reporter';
import { clearPrivateData } from '@/shared/lib/session/clear-private-data';
import { isPreviewSession } from '@/shared/lib/session/preview-session';
import {
    getSessionCookie,
    onSessionEnded,
} from '@/shared/lib/session/session-store';
import { userQueryKeys } from '@/shared/lib/user-query-keys';

/**
 * Clears the user's data whenever the session module says it ended, and once
 * the saved copy is back on start: a user in it without a stored cookie means
 * the session ended while the app was closed, or while the copy still loaded.
 */
export function SessionProvider({ children }: { children: ReactNode }) {
    const queryClient = useQueryClient();
    const isRestoring = useIsRestoring();

    useEffect(
        () =>
            onSessionEnded(() => {
                clearPrivateData(queryClient).catch(reportError);
            }),
        [queryClient],
    );

    useEffect(() => {
        if (isRestoring) return;
        let cancelled = false;
        void getSessionCookie()
            .then(cookie => {
                if (cancelled || cookie || isPreviewSession()) return;
                if (!queryClient.getQueryData(userQueryKeys.me())) return;
                return clearPrivateData(queryClient);
            })
            .catch(reportError);
        return () => {
            cancelled = true;
        };
    }, [isRestoring, queryClient]);

    return children;
}
