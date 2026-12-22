import { Bookmark } from 'lucide-react-native';

import { useSaveEvent } from '@/features/save-event';

import type { EventDetailsResponse } from '@/entities/event';

import { IconButton } from '@/shared/ui/icon-button';

import { getEventSummary } from '../lib/get-event-summary';
import type { EventActionsGuard } from '../types/event-actions-guard';

type SaveButtonProps = {
    event: EventDetailsResponse;
    guard: EventActionsGuard;
};

export function SaveButton({ event, guard }: SaveButtonProps) {
    const { saved, toggle } = useSaveEvent(getEventSummary(event));

    return (
        <IconButton
            variant={saved ? 'saved' : 'dark'}
            icon={Bookmark}
            label={saved ? 'Remove from saved' : 'Save event'}
            pressed={saved}
            className="size-10"
            hitSlop={2}
            onPress={() =>
                guard(
                    { kind: 'save-event', eventName: event.name },
                    () => void toggle(),
                )
            }
        />
    );
}
