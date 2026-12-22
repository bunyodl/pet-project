import { useQueryClient } from '@tanstack/react-query';

import {
    organizationQueryKeys,
    useGetOrganizationEvents,
} from '@/entities/organization';

import {
    COUNTED_STATUSES,
    PAST_STATUS,
    SCHEDULED_LIMIT,
} from '../../config/organization-config';

export function useOrganizationEvents(organizationSlug: string) {
    const queryClient = useQueryClient();
    const scheduled = useGetOrganizationEvents({
        organizationSlug,
        status: 'scheduled',
        limit: SCHEDULED_LIMIT,
    });
    const counted = useGetOrganizationEvents({
        organizationSlug,
        status: [...COUNTED_STATUSES],
        limit: 1,
    });

    const refetchPast = () =>
        queryClient.refetchQueries({
            queryKey: organizationQueryKeys.infiniteEvents({
                organizationSlug,
                status: PAST_STATUS,
            }),
        });

    return {
        scheduled,
        counted,
        refetchers: [scheduled.refetch, counted.refetch, refetchPast],
    };
}
