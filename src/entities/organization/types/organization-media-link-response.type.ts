import type { DateTimeString, URIString } from '@/shared/types/branded.type';

export interface OrganizationMediaLinkResponse {
    id: number;
    platform: string;
    linkURI: URIString;
    organizationId: number;
    createdAt: DateTimeString;
    updatedAt: DateTimeString | null;
}
