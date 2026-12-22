import { useQueryClient } from '@tanstack/react-query';

import {
    organizationQueryKeys,
    useGetOrganizationEvents,
} from '@/entities/organization';

import { PAST_STATUS, SCHEDULED_LIMIT } from '../../config/organization-config';

export function useOrganizationEvents(organizationSlug: string) {
    const queryClient = useQueryClient();
    const scheduled = useGetOrganizationEvents({
        organizationSlug,
        status: 'scheduled',
        limit: SCHEDULED_LIMIT,
    });
    const past = useGetOrganizationEvents({
        organizationSlug,
        status: PAST_STATUS,
        limit: 1,
    });

    const refetchPastList = () =>
        queryClient.refetchQueries({
            queryKey: organizationQueryKeys.infiniteEvents({
                organizationSlug,
                status: PAST_STATUS,
            }),
        });

    return {
        scheduled,
        past,
        refetchers: [scheduled.refetch, past.refetch, refetchPastList],
    };
}
