import type { DateTimeString, URIString } from '@/shared/types/branded.type';

export interface EventMediaLinkResponse {
    id: number;
    platform: string;
    linkURI: URIString;
    eventId: number;
    createdAt: DateTimeString;
    updatedAt: DateTimeString | null;
}
