import { MONTH_NAMES, SHORT_MONTH_NAMES } from './month-names';
import { parseDateOnly } from './parse-date-only';

interface DateOnlyFormatOptions {
    weekday?: 'long';
    year?: 'numeric';
    month?: 'long' | 'short';
    day?: 'numeric';
}

const DEFAULT_DATE_FORMAT_OPTIONS: DateOnlyFormatOptions = {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
};
const WEEKDAY_NAMES = [
    'Sunday',
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
] as const;

export function formatDateOnly(
    date: string | null | undefined,
    options: DateOnlyFormatOptions = DEFAULT_DATE_FORMAT_OPTIONS,
): string | null {
    const parsed = parseDateOnly(date);
    if (!parsed) {
        return null;
    }

    const parts: string[] = [];

    if (options.weekday === 'long') {
        const weekday = WEEKDAY_NAMES[parsed.getDay()];
        if (weekday === undefined) {
            return null;
        }
        parts.push(`${weekday},`);
    }

    const month =
        options.month === 'short'
            ? SHORT_MONTH_NAMES[parsed.getMonth()]
            : MONTH_NAMES[parsed.getMonth()];
    if (month === undefined) {
        return null;
    }
    const day = options.day === 'numeric' ? ` ${String(parsed.getDate())}` : '';
    const year = options.year === 'numeric' ? `, ${String(parsed.getFullYear())}` : '';
    parts.push(`${month}${day}${year}`);

    return parts.join(' ');
}
