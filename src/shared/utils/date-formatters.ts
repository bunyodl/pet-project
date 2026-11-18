/**
 * Formats an event date and time to a compact format with timezone
 *
 * @param eventDate - Date string in format "YYYY-MM-DD"
 * @param eventTime - Time string in format "HH:MM" or "HH:MM:SS"
 * @returns Formatted date-time string in format
 * "Mon DD, YYYY · HPM (your time)"
 *
 * @example
 * formatCompactDateTime("2025-09-20", "18:00:00")
 * // "Sep 20, 2025 · 6PM (your time)"
 */
export function formatCompactDateTime(
    eventDate: string | null,
    eventTime: string | null,
): string {
    if (!eventDate || !eventTime) return 'Date TBA';

    // Build a local runtime datetime from event wall-clock parts.
    const dateObj = new Date(`${eventDate}T${eventTime}`);

    const month = dateObj.toLocaleDateString('en-US', { month: 'short' });

    const day = dateObj.getDate().toString().padStart(2, '0');
    const year = dateObj.getFullYear().toString();

    const hours = dateObj.getHours();
    const minutes = dateObj.getMinutes();
    const period = hours >= 12 ? 'PM' : 'AM';
    const hours12 = (hours % 12 || 12).toString();

    // If minutes are 00, show only hour with AM/PM, otherwise hour:minutes
    const formattedTime =
        minutes === 0
            ? `${hours12}${period}`
            : `${hours12}:${minutes.toString().padStart(2, '0')}${period}`;

    return `${month} ${day}, ${year} · ${formattedTime} (your time)`;
}
