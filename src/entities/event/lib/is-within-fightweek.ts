import { parseDateOnly } from '@/shared/utils/date-only/parse-date-only';

import { getFightweekBounds } from './get-fightweek-bounds';

/**
 * Checks if an event date falls within the "fightweek" window.
 * Fightweek is defined as today (day 0) through the next 7 days.
 *
 * @param dateString - The event date string (ISO format or parseable date)
 * @returns true if the date is within the fightweek window, false otherwise
 */
export function isWithinFightweek(
    dateString: string | null | undefined,
): boolean {
    const eventDate = parseDateOnly(dateString);
    if (!eventDate) return false;

    const { today, upperBound } = getFightweekBounds();

    return eventDate >= today && eventDate <= upperBound;
}
