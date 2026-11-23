import {
    isBlockedWatchUrl,
    isClientVisibleWatchCandidate,
    isWatchStreamLink,
} from './link-kinds';
import {
    type EventClientMediaLinkLike,
    normalizeMediaLinks,
} from './media-link';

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
