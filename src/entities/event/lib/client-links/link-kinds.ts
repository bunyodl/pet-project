const WATCH_STREAM_KEYWORDS = [
    'watch',
    'stream',
    'live',
    'broadcast',
    'ppv',
    'pay per view',
    'fight pass',
] as const;

const TICKET_KEYWORDS = ['ticket', 'tickets', 'purchase'] as const;
const HIDDEN_EVENT_LINK_KEYWORDS = ['reference'] as const;
const BLOCKED_WATCH_URL_KEYWORDS = ['tapology.com', 'sherdog.com'] as const;
const SOCIAL_MEDIA_KEYWORDS = [
    'facebook',
    'instagram',
    'twitter',
    'x',
    'youtube',
    'tiktok',
] as const;

function containsKeyword(
    platform: string,
    keywords: readonly string[],
): boolean {
    return keywords.some(keyword => platform.includes(keyword));
}

export function isTicketLink(platform: string): boolean {
    return containsKeyword(platform, TICKET_KEYWORDS);
}

export function isWatchStreamLink(platform: string): boolean {
    return containsKeyword(platform, WATCH_STREAM_KEYWORDS);
}

export function isBlockedWatchUrl(linkURI: string): boolean {
    const normalizedLink = linkURI.toLowerCase().trim();
    return BLOCKED_WATCH_URL_KEYWORDS.some(keyword =>
        normalizedLink.includes(keyword),
    );
}

export function isClientVisibleWatchCandidate(platform: string): boolean {
    return (
        !containsKeyword(platform, HIDDEN_EVENT_LINK_KEYWORDS) &&
        !containsKeyword(platform, SOCIAL_MEDIA_KEYWORDS) &&
        !isTicketLink(platform)
    );
}
