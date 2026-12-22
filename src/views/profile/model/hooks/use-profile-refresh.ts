import { useQueryClient } from '@tanstack/react-query';

import { predictionQueryKeys } from '@/entities/prediction';

import { usePullToRefresh } from '@/shared/hooks/use-pull-to-refresh';
import { userQueryKeys } from '@/shared/lib/user-query-keys';

export function useProfileRefresh() {
    const queryClient = useQueryClient();

    return usePullToRefresh(
        () => queryClient.refetchQueries({ queryKey: userQueryKeys.me() }),
        () =>
            queryClient.refetchQueries({
                queryKey: predictionQueryKeys.profile(),
            }),
    );
}
