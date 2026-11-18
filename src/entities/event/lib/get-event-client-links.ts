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

export interface EventClientMediaLinkLike {
    platform: string;
    linkURI: string;
}

interface NormalizedMediaLink extends EventClientMediaLinkLike {
    normalizedPlatform: string;
}

function normalizePlatform(platform: string): string {
    return platform.toLowerCase().trim();
}

function containsKeyword(
    platform: string,
    keywords: readonly string[],
): boolean {
    return keywords.some(keyword => platform.includes(keyword));
}

function normalizeMediaLinks(
    mediaLinks: EventClientMediaLinkLike[],
): NormalizedMediaLink[] {
    return mediaLinks.map(mediaLink => ({
        ...mediaLink,
        normalizedPlatform: normalizePlatform(mediaLink.platform),
    }));
}

function isHiddenEventLink(platform: string): boolean {
    return containsKeyword(platform, HIDDEN_EVENT_LINK_KEYWORDS);
}

function isSocialMediaLink(platform: string): boolean {
    return containsKeyword(platform, SOCIAL_MEDIA_KEYWORDS);
}

function isTicketLink(platform: string): boolean {
    return containsKeyword(platform, TICKET_KEYWORDS);
}

function isWatchStreamLink(platform: string): boolean {
    return containsKeyword(platform, WATCH_STREAM_KEYWORDS);
}

function isBlockedWatchUrl(linkURI: string): boolean {
    const normalizedLink = linkURI.toLowerCase().trim();
    return BLOCKED_WATCH_URL_KEYWORDS.some(keyword =>
        normalizedLink.includes(keyword),
    );
}

function isClientVisibleWatchCandidate(platform: string): boolean {
    return (
        !isHiddenEventLink(platform) &&
        !isSocialMediaLink(platform) &&
        !isTicketLink(platform)
    );
}

export function getWatchStreamLink(
    mediaLinks: EventClientMediaLinkLike[],
): string | null {
    return getWatchStreamMediaLink(mediaLinks)?.linkURI ?? null;
}

export function getWatchStreamProviderName(
    mediaLinks: EventClientMediaLinkLike[],
): string | null {
    return getWatchStreamMediaLink(mediaLinks)?.platform ?? null;
}

export function getWatchStreamMediaLink<T extends EventClientMediaLinkLike>(
    mediaLinks: T[],
): T | null {
    const normalizedMediaLinks = normalizeMediaLinks(mediaLinks);

    const explicitWatchLink = normalizedMediaLinks.find(
        mediaLink =>
            isWatchStreamLink(mediaLink.normalizedPlatform) &&
            !isBlockedWatchUrl(mediaLink.linkURI),
    );

    if (explicitWatchLink) {
        return (
            mediaLinks.find(
                mediaLink => mediaLink.linkURI === explicitWatchLink.linkURI,
            ) ?? null
        );
    }

    const fallbackWatchLink = normalizedMediaLinks.find(
        mediaLink =>
            isClientVisibleWatchCandidate(mediaLink.normalizedPlatform) &&
            !isBlockedWatchUrl(mediaLink.linkURI),
    );

    return (
        mediaLinks.find(
            mediaLink => mediaLink.linkURI === fallbackWatchLink?.linkURI,
        ) ?? null
    );
}

export function getAttendEventLink(
    mediaLinks: EventClientMediaLinkLike[],
    ticketingURI: string | null,
): string | null {
    const normalizedMediaLinks = normalizeMediaLinks(mediaLinks);

    const ticketLink = normalizedMediaLinks.find(mediaLink =>
        isTicketLink(mediaLink.normalizedPlatform),
    );

    return ticketLink?.linkURI ?? ticketingURI;
}
