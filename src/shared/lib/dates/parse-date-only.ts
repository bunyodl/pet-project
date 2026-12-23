const DATE_ONLY_PATTERN = /^(\d{4})-(\d{2})-(\d{2})(?:$|T(?=\d{2}:\d{2}))/;

// `new Date('YYYY-MM-DD')` is UTC and shows the previous day in western timezones; build a local day instead.
export function parseDateOnly(date: string | null | undefined): Date | null {
    if (!date) {
        return null;
    }

    const match = DATE_ONLY_PATTERN.exec(date);
    if (!match) {
        return null;
    }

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
