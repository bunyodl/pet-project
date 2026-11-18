const DATE_ONLY_PATTERN = /^(\d{4})-(\d{2})-(\d{2})(?:$|T(?=\d{2}:\d{2}))/;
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
const DATE_TBA = 'Date TBA';
const MONTH_NAMES = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
] as const;
const SHORT_MONTH_NAMES = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec',
] as const;
const WEEKDAY_NAMES = [
    'Sunday',
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
] as const;

/**
 * Parses a calendar date from a YYYY-MM-DD value without treating it as a UTC
 * timestamp.
 *
 * This helper is for date-only API fields. It intentionally constructs a local
 * calendar date from year/month/day parts so western timezones do not shift
 * the value to the previous day.
 */
export function parseDateOnly(date: string | null | undefined): Date | null {
    if (!date) return null;

    const match = DATE_ONLY_PATTERN.exec(date);
    if (!match) return null;

    const [, year, month, day] = match;
    if (year === undefined || month === undefined || day === undefined) {
        return null;
    }
    const parsed = new Date(Number(year), Number(month) - 1, Number(day));

    if (
        parsed.getFullYear() !== Number(year) ||
        parsed.getMonth() !== Number(month) - 1 ||
        parsed.getDate() !== Number(day)
    ) {
        return null;
    }

    return parsed;
}

export function getDateOnlyParts(date: string | null | undefined) {
    const parsed = parseDateOnly(date);
    if (!parsed) return null;

    const month = SHORT_MONTH_NAMES[parsed.getMonth()];
    if (month === undefined) return null;

    return {
        year: parsed.getFullYear(),
        month,
        day: parsed.getDate(),
    };
}

export function compareDateOnly(
    a: string | null | undefined,
    b: string | null | undefined,
): number {
    const dateA = parseDateOnly(a)?.getTime() ?? 0;
    const dateB = parseDateOnly(b)?.getTime() ?? 0;
    return dateA - dateB;
}

export function formatDateOnly(
    date: string | null | undefined,
    options: DateOnlyFormatOptions = DEFAULT_DATE_FORMAT_OPTIONS,
): string | null {
    const parsed = parseDateOnly(date);
    if (!parsed) return null;

    const parts: string[] = [];

    if (options.weekday === 'long') {
        const weekday = WEEKDAY_NAMES[parsed.getDay()];
        if (weekday === undefined) return null;
        parts.push(`${weekday},`);
    }

    const month =
        options.month === 'short'
            ? SHORT_MONTH_NAMES[parsed.getMonth()]
            : MONTH_NAMES[parsed.getMonth()];
    if (month === undefined) return null;
    const day = options.day === 'numeric' ? ` ${String(parsed.getDate())}` : '';
    const year =
        options.year === 'numeric' ? `, ${String(parsed.getFullYear())}` : '';
    parts.push(`${month}${day}${year}`);

    return parts.join(' ');
}

export function withDateTBA(
    formatter: () => string | null | undefined,
): string {
    return formatter() ?? DATE_TBA;
}
