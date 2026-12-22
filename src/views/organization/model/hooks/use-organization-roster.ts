import { useQuery } from '@tanstack/react-query';

import { getOrganizationRoster } from '@/shared/api/mock/organization-roster/get-organization-roster';
import { useFeature } from '@/shared/hooks/use-feature';

import { organizationViewKeys } from '../query-keys';

export function useOrganizationRoster(organizationSlug: string) {
    const { enabled } = useFeature('organizationRoster');

    return useQuery({
        queryKey: organizationViewKeys.roster(organizationSlug),
        queryFn: getOrganizationRoster,
        enabled,
        networkMode: 'always',
        meta: { persist: false },
    });
}
