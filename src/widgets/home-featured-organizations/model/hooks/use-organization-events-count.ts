import { useGetOrganizationEvents } from '@/entities/organization';

const COUNTED_STATUSES = ['scheduled', 'finished'] as const;

export function useOrganizationEventsCount(organizationSlug: string): number | undefined {
    const events = useGetOrganizationEvents({
        organizationSlug,
        status: [...COUNTED_STATUSES],
        limit: 1,
    });

    return events.data?.eventsCount;
}
