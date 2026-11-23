export function getEventCategory(eventName: string): string {
    if (!eventName.includes(':')) {
        return eventName.trim();
    }

    return eventName.split(':')[0]?.trim() || eventName.trim();
}
