const CLOCK: Intl.DateTimeFormatOptions = {
    hour: 'numeric',
    minute: '2-digit',
};
const DAY: Intl.DateTimeFormatOptions = {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
};

export function formatReminderClock(at: number): string {
    return new Intl.DateTimeFormat('en-US', CLOCK).format(at);
}

export function formatReminderDay(at: number): string {
    return new Intl.DateTimeFormat('en-US', DAY).format(at);
}
