import { useQuery, useQueryClient } from '@tanstack/react-query';

import { fighterQueryKeys, getFighters } from '@/entities/fighter';
import { getOrganizations, organizationQueryKeys } from '@/entities/organization';

import { unwrap } from '@/shared/api/unwrap';
import { isFeatureEnabled } from '@/shared/config/feature-flags/is-feature-enabled';
import { usePullToRefresh } from '@/shared/hooks/use-pull-to-refresh';

import { COUNT_QUERY, COUNT_STALE_TIME_MS } from '../../config/explore-config';

const FIGHTER_COUNT_KEY = fighterQueryKeys.list(COUNT_QUERY);
const ORGANIZATION_COUNT_KEY = [...organizationQueryKeys.lists(), 'count'] as const;

export function useExploreCounts() {
    const queryClient = useQueryClient();
    const fighters = useQuery({
        queryKey: FIGHTER_COUNT_KEY,
        queryFn: async () =>
            unwrap(await getFighters(COUNT_QUERY), "We couldn't count the fighters. Try again."),
        select: data => data.fightersCount,
        enabled: isFeatureEnabled('fighters'),
        staleTime: COUNT_STALE_TIME_MS,
    });
    const organizations = useQuery({
        queryKey: ORGANIZATION_COUNT_KEY,
        queryFn: async () =>
            unwrap(
                await getOrganizations(COUNT_QUERY),
                "We couldn't count the organizations. Try again.",
            ),
        select: data => data.organizationsCount,
        enabled: isFeatureEnabled('organizations'),
        staleTime: COUNT_STALE_TIME_MS,
    });
    const refresh = usePullToRefresh(
        () => queryClient.refetchQueries({ queryKey: FIGHTER_COUNT_KEY }),
        () => queryClient.refetchQueries({ queryKey: ORGANIZATION_COUNT_KEY }),
    );

    return {
        fighterCount: fighters.data,
        organizationCount: organizations.data,
        ...refresh,
    };
}
