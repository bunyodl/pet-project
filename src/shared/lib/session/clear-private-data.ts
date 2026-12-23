import { hashKey, type Query, type QueryClient } from '@tanstack/react-query';

import { reportError } from '@/shared/lib/error-reporter';
import { saveQueryCacheNow } from '@/shared/lib/offline/query-persistence';
import { queryCacheStorage } from '@/shared/lib/offline/storage';
import { userQueryKeys } from '@/shared/lib/user-query-keys';

import { GUEST_PROMPT_DISMISSED_STORAGE_KEY } from './guest-prompt-storage-key';

const ME_HASH = hashKey(userQueryKeys.me());
const PRIVATE_ROOTS: unknown[] = ['prediction', 'notifications-feed'];

function isPrivate({ queryKey, queryHash }: Query): boolean {
    const [root] = queryKey;
    if (PRIVATE_ROOTS.includes(root)) {
        return true;
    }
    return root === 'user' && queryHash !== ME_HASH;
}

export async function clearPrivateData(queryClient: QueryClient): Promise<void> {
    await queryClient.cancelQueries({
        queryKey: userQueryKeys.me(),
        exact: true,
    });
    queryClient.setQueryData(userQueryKeys.me(), null);
    const dismissCleared = queryCacheStorage
        .removeItem(GUEST_PROMPT_DISMISSED_STORAGE_KEY)
        .catch(reportError);
    queryClient.removeQueries({ predicate: isPrivate });
    await saveQueryCacheNow(queryClient);
    await dismissCleared;
}
