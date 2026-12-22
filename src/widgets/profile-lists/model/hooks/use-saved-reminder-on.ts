import { useEventReminder } from '@/features/event-reminder';

import type { SavedEvent } from '@/shared/api/mock/saved/saved-event';
import { parseDateOnly } from '@/shared/lib/dates/parse-date-only';

export function useSavedReminderOn(event: SavedEvent): boolean {
    const { reminder } = useEventReminder({
        slug: event.slug,
        name: event.name,
        startsAt: parseDateOnly(event.date)?.getTime() ?? 0,
    });

    return reminder !== null;
}
