import type { SavedEvent } from '@/shared/api/mock/saved/saved-event';
import { getDateOnlyParts } from '@/shared/lib/dates/get-date-only-parts';

const NO_DATE = { month: 'TBA', day: '' };

export function getSavedTile(date: string | null): {
    month: string;
    day: string;
} {
    const parts = getDateOnlyParts(date);
    return parts ? { month: parts.month.toUpperCase(), day: String(parts.day) } : NO_DATE;
}

export function buildSavedMeta(place: string | null, reminderOn: boolean): string {
    return [place, reminderOn ? 'Reminder on' : null].filter(Boolean).join(' · ');
}

export function sortSavedByDate(events: SavedEvent[], limit: number) {
    return [...events]
        .sort((a, b) => {
            if (a.date === b.date) {
                return 0;
            }
            if (a.date === null) {
                return 1;
            }
            if (b.date === null) {
                return -1;
            }
            return a.date.localeCompare(b.date);
        })
        .slice(0, limit);
}
