import { parseDateOnly } from '@/shared/lib/dates/parse-date-only';

import { getFightweekBounds } from './get-fightweek-bounds';

export function isWithinFightweek(dateString: string | null | undefined): boolean {
    const eventDate = parseDateOnly(dateString);
    if (!eventDate) {
        return false;
    }

    const { today, upperBound } = getFightweekBounds();

    return eventDate >= today && eventDate <= upperBound;
}
