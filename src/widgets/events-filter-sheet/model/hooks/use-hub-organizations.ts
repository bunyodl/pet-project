import { useQuery } from '@tanstack/react-query';

import { getOrganizations, organizationQueryKeys } from '@/entities/organization';

import { unwrap } from '@/shared/api/unwrap';

import { ORGANIZATION_LIMIT } from '../../config/filter-sheet-config';

const PARAMS = { limit: ORGANIZATION_LIMIT };

export function useHubOrganizations() {
    return useQuery({
        queryKey: organizationQueryKeys.list(PARAMS),
        queryFn: async () =>
            unwrap(await getOrganizations(PARAMS), "We couldn't load organizations. Try again."),
        select: data => data.organizations,
    });
}
