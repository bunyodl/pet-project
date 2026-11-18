/**
 * Formats an event display name as `name: title` when a title exists,
 * otherwise returns just the event name.
 */
export function formatEventDisplayName({
    name,
    title,
}: {
    name: string;
    title?: string | null;
}): string {
    const trimmedTitle = title?.trim();
    return trimmedTitle ? `${name}: ${trimmedTitle}` : name;
}
