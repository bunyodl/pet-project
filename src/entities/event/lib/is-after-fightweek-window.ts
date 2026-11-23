import { parseDateOnly } from '@/shared/utils/date-only/parse-date-only';

import { getFightweekBounds } from './get-fightweek-bounds';

export function isAfterFightweekWindow(
    dateString: string | null | undefined,
): boolean {
    const eventDate = parseDateOnly(dateString);
    if (!eventDate) return false;

    const { upperBound } = getFightweekBounds();

    return eventDate > upperBound;
}
