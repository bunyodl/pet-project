import { useQuery } from '@tanstack/react-query';

import { useGetCurrentUser } from '@/shared/hooks/use-get-current-user';

import type { GetUserPicksQuery } from '../../api/contracts/get-user-picks.contract';
import { getUserPicks } from '../../api/get-user-picks.api';
import { predictionQueryKeys } from '../query-keys';

interface UseGetUserPicksOptions {
    enabled?: boolean;
}

export function useGetUserPicks(
    query: GetUserPicksQuery,
    { enabled = true }: UseGetUserPicksOptions = {},
) {
    const { data: currentUser } = useGetCurrentUser();

    return useQuery({
        queryKey: predictionQueryKeys.picksList(query),
        queryFn: () => getUserPicks(query),
        enabled: enabled && Boolean(currentUser),
    });
}
