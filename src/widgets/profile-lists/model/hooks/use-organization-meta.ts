import { useGetOrganizationEvents } from '@/entities/organization';

import { useNow } from '@/shared/hooks/use-now';

import {
    NEXT_EVENTS_LIMIT,
    NOW_STEP_MS,
} from '../../config/profile-lists-config';
import { getNextEventMeta } from '../../lib/get-next-event-meta';

export function useOrganizationMeta(slug: string, storedMeta: string): string {
    const now = useNow(NOW_STEP_MS);
    const { data } = useGetOrganizationEvents({
        organizationSlug: slug,
        status: 'scheduled',
        limit: NEXT_EVENTS_LIMIT,
    });

    return getNextEventMeta(data?.events ?? [], now) ?? storedMeta;
}
