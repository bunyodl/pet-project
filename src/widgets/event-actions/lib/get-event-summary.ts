import type { SavedEventSummary } from '@/features/save-event';

import type { EventDetailsResponse } from '@/entities/event';

export function getEventSummary(
    event: EventDetailsResponse,
): SavedEventSummary {
    const place = [event.venue, event.location].filter(Boolean).join(', ');

    return {
        slug: event.slug,
        name: event.name,
        date: event.date,
        place: place || null,
        posterURI: event.posterURI ?? event.bannerURI,
    };
}
