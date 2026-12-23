import Bookmark from 'lucide-react-native/icons/bookmark';
import { type ComponentRef, useRef } from 'react';
import type { View } from 'react-native';

import { useSaveEvent } from '@/features/save-event';

import type { EventDetailsResponse } from '@/entities/event';

import { reportError } from '@/shared/lib/error-reporter';
import { IconButton } from '@/shared/ui/icon-button';
import { showToast } from '@/shared/ui/show-toast';

import { getEventSummary } from '../lib/get-event-summary';
import type { EventActionsGuard } from '../types/event-actions-guard';

interface SaveButtonProps {
    event: EventDetailsResponse;
    guard: EventActionsGuard;
}

export function SaveButton({ event, guard }: SaveButtonProps) {
    const { saved, toggle } = useSaveEvent(getEventSummary(event));
    const openerRef = useRef<ComponentRef<typeof View>>(null);

    async function toggleSaved() {
        try {
            await toggle();
        } catch (error) {
            reportError(error);
            showToast({
                message: saved
                    ? "Couldn't remove the event from Saved. Try again."
                    : "Couldn't save the event. Try again.",
                tone: 'loss',
            });
        }
    }

    return (
        <IconButton
            ref={openerRef}
            variant={saved ? 'saved' : 'dark'}
            icon={Bookmark}
            label={saved ? 'Remove from saved' : 'Save event'}
            pressed={saved}
            className="size-10"
            hitSlop={2}
            onPress={() =>
                guard(
                    { kind: 'save-event', eventName: event.name },
                    () => void toggleSaved(),
                    openerRef,
                )
            }
        />
    );
}
