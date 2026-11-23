import { useQuery } from '@tanstack/react-query';

import {
    getOrganizations,
    organizationQueryKeys,
} from '@/entities/organization';

import { unwrap } from '@/shared/api/unwrap';

import { ORGANIZATION_LIMIT } from '../../config/filter-sheet-config';

export function useHubOrganizations() {
    return useQuery({
        queryKey: [
            ...organizationQueryKeys.lists(),
            'filter',
            ORGANIZATION_LIMIT,
        ],
        queryFn: async () =>
            unwrap(
                await getOrganizations({ limit: ORGANIZATION_LIMIT }),
                'Failed to fetch organizations',
            ).organizations,
    });
}
