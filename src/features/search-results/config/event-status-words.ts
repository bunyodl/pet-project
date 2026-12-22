import type { EventStatus } from '@/shared/types/fight/event-status.type';

export const EVENT_STATUS_WORDS: Record<EventStatus, string> = {
    scheduled: 'Upcoming',
    finished: 'Results',
    cancelled: 'Cancelled',
};
