import { type EventDetailsResponse, getEventStartTime } from '@/entities/event';

import { isFeatureEnabled } from '@/shared/config/feature-flags/is-feature-enabled';
import { useNow } from '@/shared/hooks/use-now';

import { CLOCK_STEP_MS } from '../config/event-actions-config';
import type { EventActionsGuard } from '../types/event-actions-guard';
import { RemindMeButton } from './remind-me-button';

interface RemindMeSlotProps {
    event: EventDetailsResponse;
    guard: EventActionsGuard;
}

export function RemindMeSlot({ event, guard }: RemindMeSlotProps) {
    const now = useNow(CLOCK_STEP_MS);
    const startsAt = getEventStartTime(event);
    const upcoming = event.status !== 'finished' && event.status !== 'cancelled';

    if (!isFeatureEnabled('eventReminders') || !upcoming) {
        return null;
    }
    if (startsAt === null || startsAt <= now) {
        return null;
    }

    return (
        <RemindMeButton target={{ slug: event.slug, name: event.name, startsAt }} guard={guard} />
    );
}
