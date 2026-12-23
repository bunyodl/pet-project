import { useQueryClient } from '@tanstack/react-query';

import { eventQueryKeys } from '@/entities/event';
import { predictionQueryKeys } from '@/entities/prediction';

import { usePullToRefresh } from '@/shared/hooks/use-pull-to-refresh';

export function useEventRefresh(slug: string) {
    const queryClient = useQueryClient();
    return usePullToRefresh(
        () => queryClient.refetchQueries({ queryKey: eventQueryKeys.detailsBySlug(slug) }),
        () => queryClient.refetchQueries({ queryKey: predictionQueryKeys.eventStats(slug) }),
    );
}
