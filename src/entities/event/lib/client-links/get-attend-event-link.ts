import { isTicketLink } from './link-kinds';
import {
    type EventClientMediaLinkLike,
    normalizeMediaLinks,
} from './media-link';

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
