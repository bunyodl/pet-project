import { getWatchStreamMediaLink } from './get-watch-stream-media-link';
import type { EventClientMediaLinkLike } from './media-link';

export function getWatchStreamLink(
    mediaLinks: EventClientMediaLinkLike[],
): string | null {
    return getWatchStreamMediaLink(mediaLinks)?.linkURI ?? null;
}
