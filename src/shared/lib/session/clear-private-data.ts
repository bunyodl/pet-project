import { hashKey, type Query, type QueryClient } from '@tanstack/react-query';

import { saveQueryCacheNow } from '@/shared/lib/offline/query-persistence';
import { queryCacheStorage } from '@/shared/lib/offline/storage';
import { userQueryKeys } from '@/shared/lib/user-query-keys';

export const GUEST_PROMPT_DISMISSED_STORAGE_KEY =
    'greyball.guest-prompt-dismissed';

const ME_HASH = hashKey(userQueryKeys.me());

function isPrivate({ queryKey, queryHash }: Query): boolean {
    const [root] = queryKey;
    if (root === 'prediction') return true;
    return root === 'user' && queryHash !== ME_HASH;
}

export async function clearPrivateData(
    queryClient: QueryClient,
): Promise<void> {
    await queryClient.cancelQueries({
        queryKey: userQueryKeys.me(),
        exact: true,
    });
    queryClient.setQueryData(userQueryKeys.me(), null);
    queryClient.removeQueries({ predicate: isPrivate });
    await queryCacheStorage.removeItem(GUEST_PROMPT_DISMISSED_STORAGE_KEY);
    await saveQueryCacheNow(queryClient);
}
