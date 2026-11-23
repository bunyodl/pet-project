import type { EventDetailsResponse } from '@/entities/event';

export function getEventPlace({
    venue,
    location,
}: Pick<EventDetailsResponse, 'venue' | 'location'>): string | null {
    const place = [venue, location].filter(Boolean).join(', ');

    return place || null;
}
