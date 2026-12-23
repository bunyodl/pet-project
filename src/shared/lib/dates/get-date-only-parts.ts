import { SHORT_MONTH_NAMES } from './month-names';
import { parseDateOnly } from './parse-date-only';

export function getDateOnlyParts(date: string | null | undefined) {
    const parsed = parseDateOnly(date);
    if (!parsed) {
        return null;
    }

    const month = SHORT_MONTH_NAMES[parsed.getMonth()];
    if (month === undefined) {
        return null;
    }

    return {
        year: parsed.getFullYear(),
        month,
        day: parsed.getDate(),
    };
}
