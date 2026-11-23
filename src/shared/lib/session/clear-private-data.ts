import { hashKey, type Query, type QueryClient } from '@tanstack/react-query';

import { saveQueryCacheNow } from '@/shared/lib/offline/query-persistence';
import { userQueryKeys } from '@/shared/lib/user-query-keys';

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
    await saveQueryCacheNow(queryClient);
}
