export function getShowEventsLabel(count: number | undefined) {
    if (count === undefined) {
        return 'Show Events';
    }
    return `Show ${count} ${count === 1 ? 'Event' : 'Events'}`;
}
