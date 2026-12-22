import type { OrganizationMediaLinkResponse } from '@/entities/organization';

import { getOpenableUrl } from '@/shared/lib/open-link';
import { getSocialIcon } from '@/shared/lib/social/get-social-icon';

export function findWebsiteUrl(
    mediaLinks: OrganizationMediaLinkResponse[],
): string | null {
    const website = mediaLinks.find(
        link => getSocialIcon(link.platform) === 'website',
    );

    return getOpenableUrl(website?.linkURI);
}
