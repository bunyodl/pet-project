import type {
    DateString,
    DateTimeString,
    URIString,
} from '@/shared/types/branded.type';

export interface EventBaseResponse {
    id: number;
    slug: string;
    fullName: string;
    name: string;
    title: string | null;
    date: DateString | null;
    time: DateTimeString | null;
    timezone: string | null;
    startsAt: DateTimeString | null;
    location: string | null;
    venue: string | null;
    bannerURI: URIString | null;
    posterURI: URIString | null;
    ticketingURI: URIString | null;
    featured: boolean;
    predictionsEnabled: boolean;
    tapologyId: string | null;
}
