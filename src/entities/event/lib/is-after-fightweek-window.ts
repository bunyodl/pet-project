import { parseDateOnly } from '@/shared/utils/date-only/parse-date-only';

import { getFightweekBounds } from './get-fightweek-bounds';

/**
 * Checks if an event date falls after the fightweek upper bound.
 * Fightweek ends on day 7 (inclusive); this returns true for day 8+.
 *
 * @param dateString - The event date string (ISO format or parseable date)
 * @returns true if the date is after the fightweek window, false otherwise
 */
export function isAfterFightweekWindow(
    dateString: string | null | undefined,
): boolean {
    const eventDate = parseDateOnly(dateString);
    if (!eventDate) return false;

    const { upperBound } = getFightweekBounds();

    return eventDate > upperBound;
}
