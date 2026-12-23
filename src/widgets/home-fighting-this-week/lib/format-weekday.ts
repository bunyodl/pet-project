import { parseDateOnly } from '@/shared/lib/dates/parse-date-only';

export function formatWeekday(date: string | null): string | null {
    const parsed = parseDateOnly(date);
    if (!parsed) {
        return null;
    }
    return new Intl.DateTimeFormat('en-US', { weekday: 'short' }).format(parsed);
}
