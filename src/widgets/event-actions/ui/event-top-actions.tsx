import type { EventDetailsResponse } from '@/entities/event';

import { isFeatureEnabled } from '@/shared/config/feature-flags/is-feature-enabled';

import type { EventActionsGuard } from '../types/event-actions-guard';
import { SaveButton } from './save-button';
import { ShareButton } from './share-button';

interface EventTopActionsProps {
    event: EventDetailsResponse;
    guard: EventActionsGuard;
}

export function EventTopActions({ event, guard }: EventTopActionsProps) {
    const canSave = isFeatureEnabled('saved') && event.status !== 'cancelled';

    return (
        <>
            <ShareButton event={event} />
            {canSave ? <SaveButton event={event} guard={guard} /> : null}
        </>
    );
}
