import type { EventSummaryResponse } from '@/entities/event';

import { StatusTag } from '@/shared/ui/status-tag';

interface RowTagProps {
    event: EventSummaryResponse;
    mode: 'upcoming' | 'past';
}

export function RowTag({ event, mode }: RowTagProps) {
    if (mode === 'past') {
        return <StatusTag variant="final" label="Results" />;
    }
    return event.ticketingURI ? (
        <StatusTag variant="upcoming" label="Tickets" />
    ) : (
        <StatusTag variant="neutral" label="Announced" />
    );
}
