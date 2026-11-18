import { useQuery } from '@tanstack/react-query';

import { isErrorResponse } from '@/shared/utils/is-error-response';

import type { GetEventDetailsResponse } from '../../api/contracts/get-event-details.contract';
import { fetchEventDetails } from '../../api/get-event-details.api';
import { eventQueryKeys } from '../query-keys';

export function useGetEventDetails(eventSlug: string, enabled = true) {
    return useQuery<GetEventDetailsResponse>({
        queryKey: eventQueryKeys.detailsBySlug(eventSlug),
        queryFn: async () => {
            const response = await fetchEventDetails(eventSlug);

            if (isErrorResponse(response)) {
                throw new Error(
                    response.message || 'Failed to fetch event details',
                );
            }

            return response.data;
        },
        staleTime: 1000 * 60 * 5,
        enabled: enabled && Boolean(eventSlug),
    });
}
