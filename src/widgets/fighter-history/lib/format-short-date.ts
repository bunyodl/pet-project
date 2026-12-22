const SHORT_DATE = new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
});

export function formatShortDate(date: Date): string {
    return SHORT_DATE.format(date);
}
