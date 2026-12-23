import { useQuery } from '@tanstack/react-query';

import { unwrap } from '@/shared/api/unwrap';

import type { GetEventDetailsResponse } from '../../api/contracts/get-event-details.contract';
import { fetchEventDetails } from '../../api/get-event-details.api';
import { eventQueryKeys } from '../query-keys';

export function useGetEventDetails(eventSlug: string, enabled = true) {
    return useQuery<GetEventDetailsResponse>({
        queryKey: eventQueryKeys.detailsBySlug(eventSlug),
        queryFn: async () => {
            const response = await fetchEventDetails(eventSlug);

            return unwrap(response, "We couldn't load this event. Try again.");
        },
        staleTime: 1000 * 60 * 5,
        enabled: enabled && Boolean(eventSlug),
    });
}
