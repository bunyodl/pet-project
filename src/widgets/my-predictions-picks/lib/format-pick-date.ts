import { SHORT_MONTH_NAMES } from '@/shared/lib/dates/month-names';
import { parseDateOnly } from '@/shared/lib/dates/parse-date-only';

const SHORT_WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export function formatPickDate(date: string | null): string | null {
    const parsed = parseDateOnly(date);
    if (!parsed) {
        return null;
    }
    const weekday = SHORT_WEEKDAYS[parsed.getDay()];
    const month = SHORT_MONTH_NAMES[parsed.getMonth()];
    if (weekday === undefined || month === undefined) {
        return null;
    }
    return `${weekday}, ${month} ${String(parsed.getDate())}`;
}
