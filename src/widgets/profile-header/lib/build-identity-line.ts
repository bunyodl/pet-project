const FAN_SINCE_FORMAT: Intl.DateTimeFormatOptions = {
    month: 'short',
    year: 'numeric',
};

function formatFanSince(createdAt: string): string | null {
    const joined = new Date(createdAt);
    if (Number.isNaN(joined.getTime())) return null;
    return `Fan since ${new Intl.DateTimeFormat('en-US', FAN_SINCE_FORMAT).format(joined)}`;
}

export function buildIdentityLine(
    createdAt: string,
    city: string | undefined,
): string {
    return [formatFanSince(createdAt), city?.trim()]
        .filter(Boolean)
        .join(' · ');
}
