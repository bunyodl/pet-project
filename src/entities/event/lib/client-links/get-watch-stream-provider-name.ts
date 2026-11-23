import { getWatchStreamMediaLink } from './get-watch-stream-media-link';
import type { EventClientMediaLinkLike } from './media-link';

export function getWatchStreamProviderName(
    mediaLinks: EventClientMediaLinkLike[],
): string | null {
    return getWatchStreamMediaLink(mediaLinks)?.platform ?? null;
}
