import type { URIString } from '@/shared/types/branded.type';

import type { OrganizationMediaLinkResponse } from './organization-media-link-response.type';

export interface OrganizationDetailsResponse {
    id: number;
    slug: string;
    fullName: string;
    alias: string;
    headquarters: string | null;
    ownedBy: string | null;
    logoURI: URIString | null;
    foundedOn: string | null;
    mediaLinks: OrganizationMediaLinkResponse[];
}
