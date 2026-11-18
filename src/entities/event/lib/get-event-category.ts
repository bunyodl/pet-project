/**
 * Extracts the event category prefix before the colon.
 * e.g. "UFC Fight Night: Strickland vs Hernandez" → "UFC Fight Night"
 */
export function getEventCategory(eventName: string): string {
    if (!eventName.includes(':')) {
        return eventName.trim();
    }

    return eventName.split(':')[0]?.trim() || eventName.trim();
}
