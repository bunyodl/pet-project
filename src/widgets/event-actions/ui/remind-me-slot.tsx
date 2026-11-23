import type { EventDetailsResponse } from '@/entities/event';

import { isFeatureEnabled } from '@/shared/config/feature-flags/is-feature-enabled';
import { useNow } from '@/shared/hooks/use-now';

import type { EventActionsGuard } from '../types/event-actions-guard';
import { RemindMeButton } from './remind-me-button';

const CLOCK_STEP_MS = 60_000;

type RemindMeSlotProps = {
    event: EventDetailsResponse;
    guard: EventActionsGuard;
};

export function RemindMeSlot({ event, guard }: RemindMeSlotProps) {
    const now = useNow(CLOCK_STEP_MS);
    const startsAt = event.startsAt ? new Date(event.startsAt).getTime() : NaN;
    const upcoming =
        event.status !== 'finished' && event.status !== 'cancelled';

    if (!isFeatureEnabled('eventReminders') || !upcoming) return null;
    if (Number.isNaN(startsAt) || startsAt <= now) return null;

    return (
        <RemindMeButton
            target={{ slug: event.slug, name: event.name, startsAt }}
            guard={guard}
        />
    );
}
