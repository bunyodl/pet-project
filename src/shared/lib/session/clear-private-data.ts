import { hashKey, type Query, type QueryClient } from '@tanstack/react-query';

import { saveQueryCacheNow } from '@/shared/lib/offline/query-persistence';
import { userQueryKeys } from '@/shared/lib/user-query-keys';

const ME_HASH = hashKey(userQueryKeys.me());

// Literal key roots: shared code may not import an entity's key factory.
function isPrivate({ queryKey, queryHash }: Query): boolean {
    const [root] = queryKey;
    if (root === 'prediction') return true;
    return root === 'user' && queryHash !== ME_HASH;
}

/**
 * Removes the signed-in user's data from memory and from the saved copy on
 * the phone. Public data (events, fighters, ...) stays for offline reading.
 * Called on every session end: `SessionProvider` and the sign-out mutation.
 */
export async function clearPrivateData(
    queryClient: QueryClient,
): Promise<void> {
    // A get-session answer still in flight would put the user back.
    await queryClient.cancelQueries({
        queryKey: userQueryKeys.me(),
        exact: true,
    });
    // Before the removal: a removed query no longer updates mounted screens.
    queryClient.setQueryData(userQueryKeys.me(), null);
    queryClient.removeQueries({ predicate: isPrivate });
    await saveQueryCacheNow(queryClient);
}
