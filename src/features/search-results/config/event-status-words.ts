import type { EventStatus } from '@/entities/event';

export const EVENT_STATUS_WORDS: Record<EventStatus, string> = {
    scheduled: 'Upcoming',
    finished: 'Results',
    cancelled: 'Cancelled',
};
