import type { URIString } from '@/shared/types/branded.type';

export interface EventDetailsOrganizationResponse {
    id: number;
    name: string;
    logoUri: URIString | null;
    slug: string;
}
