import { View } from 'react-native';

import type { EventDetailsResponse } from '@/entities/event';

import { StatusTag } from '@/shared/ui/status-tag';

import { getEventBoutsChip } from '../lib/get-event-bouts-chip';
import { getEventStatusTag } from '../lib/get-event-status-tag';

export function EventChips({ event }: { event: EventDetailsResponse }) {
    const bouts = getEventBoutsChip(event);

    return (
        <View className="flex-row flex-wrap gap-2">
            <StatusTag {...getEventStatusTag(event.status)} />
            {bouts ? <StatusTag variant="neutral" label={bouts} /> : null}
        </View>
    );
}
