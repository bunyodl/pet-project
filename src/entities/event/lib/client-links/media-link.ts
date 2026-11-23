export interface EventClientMediaLinkLike {
    platform: string;
    linkURI: string;
}

export interface NormalizedMediaLink extends EventClientMediaLinkLike {
    normalizedPlatform: string;
}

export function normalizeMediaLinks(
    mediaLinks: EventClientMediaLinkLike[],
): NormalizedMediaLink[] {
    return mediaLinks.map(mediaLink => ({
        ...mediaLink,
        normalizedPlatform: mediaLink.platform.toLowerCase().trim(),
    }));
}
