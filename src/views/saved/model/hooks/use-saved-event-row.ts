import { useEventReminder } from '@/features/event-reminder';
import { useSaveEvent } from '@/features/save-event';

import type { SavedEvent } from '@/shared/api/mock/saved/saved-event';
import { parseDateOnly } from '@/shared/lib/dates/parse-date-only';
import { showToast } from '@/shared/ui/show-toast';

import { getSavedEventStatus } from '../../lib/get-saved-event-status';

export function useSavedEventRow(event: SavedEvent) {
    const { savedAt: _savedAt, ...summary } = event;
    const { toggle } = useSaveEvent(summary);
    const { reminder } = useEventReminder({
        slug: event.slug,
        name: event.name,
        startsAt: parseDateOnly(event.date)?.getTime() ?? 0,
    });

    async function remove() {
        await toggle();
        showToast({
            message: 'Removed from saved',
            action: { label: 'Undo', onPress: () => void toggle() },
        });
    }

    return {
        status: getSavedEventStatus(
            event.date,
            reminder?.lead ?? null,
            new Date(),
        ),
        remove,
    };
}
