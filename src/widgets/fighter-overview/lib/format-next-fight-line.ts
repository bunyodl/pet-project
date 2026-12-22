const DAY_FORMAT: Intl.DateTimeFormatOptions = {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
};

export function formatNextFightLine(eventName: string, start: Date): string {
    return `${eventName} · ${new Intl.DateTimeFormat('en-US', DAY_FORMAT).format(start)}`;
}
