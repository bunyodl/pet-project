import type { EventStatus } from '@/shared/types/fight/event-status.type';
import type { StatusTagProps } from '@/shared/ui/status-tag';

export function getEventStatusTag(
    status: EventStatus | null,
): Pick<StatusTagProps, 'variant' | 'label'> {
    if (status === 'finished') {
        return { variant: 'final', label: 'Final' };
    }
    if (status === 'cancelled') {
        return { variant: 'cancelled', label: 'Cancelled' };
    }

    return { variant: 'upcoming', label: 'Upcoming' };
}
