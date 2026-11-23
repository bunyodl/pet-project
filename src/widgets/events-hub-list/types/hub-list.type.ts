import type { EventSummaryResponse } from '@/entities/event';

export type HubTab = 'upcoming' | 'live' | 'past';
export type HubStatus = 'scheduled' | 'finished';
export type HubSort = 'soonest' | 'followed';

export interface HubFilters {
    category: string;
    organizationId: number | null;
    regionId: number | null;
    sort: HubSort;
}

export type HubItem =
    | { kind: 'featured'; event: EventSummaryResponse }
    | { kind: 'month'; label: string }
    | { kind: 'event'; event: EventSummaryResponse };
