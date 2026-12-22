const DAY_FORMAT: Intl.DateTimeFormatOptions = {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
};

export function formatNextEventLine(
    start: Date | null,
    location: string | null | undefined,
): string {
    const day = start
        ? new Intl.DateTimeFormat('en-US', DAY_FORMAT).format(start)
        : null;

    return [day, location].filter(Boolean).join(' · ');
}

export function formatDaysAway(daysAway: number): string {
    return daysAway > 0 ? `${daysAway}d` : 'Today';
}
