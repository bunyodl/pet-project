import type { QueryClient } from '@tanstack/react-query';

import { reportError } from '@/shared/lib/error-reporter';
import { clearPrivateData } from '@/shared/lib/session/clear-private-data';
import { isPreviewSession } from '@/shared/lib/session/preview-session';
import { getSessionCookie } from '@/shared/lib/session/session-store';
import { userQueryKeys } from '@/shared/lib/user-query-keys';

/**
 * Once the saved copy is back on start: a user in it without a stored cookie
 * means the session ended while the app was closed.
 */
export async function dropStaleSession(
    queryClient: QueryClient,
): Promise<void> {
    try {
        const cookie = await getSessionCookie();
        if (cookie || isPreviewSession()) return;
        if (!queryClient.getQueryData(userQueryKeys.me())) return;
        await clearPrivateData(queryClient);
    } catch (error) {
        reportError(error);
    }
}
