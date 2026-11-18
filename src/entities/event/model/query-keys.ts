import type { GetEventsRequest } from '../api/contracts/get-events.contract';

type EventsQueryParams = Omit<GetEventsRequest, 'offset' | 'limit'>;

export const eventQueryKeys = {
    all: ['event'] as const,
    lists: () => [...eventQueryKeys.all, 'list'] as const,
    list: (params: GetEventsRequest = {}) =>
        [...eventQueryKeys.lists(), params] as const,
    infiniteList: (params: EventsQueryParams = {}) =>
        [...eventQueryKeys.lists(), 'infinite', params] as const,
    search: (query: string) =>
        [...eventQueryKeys.lists(), 'search', 'infinite', query] as const,
    details: () => [...eventQueryKeys.all, 'detail'] as const,
    detail: (eventId: number) =>
        [...eventQueryKeys.details(), eventId] as const,
    detailsBySlug: (eventSlug: string) =>
        [...eventQueryKeys.details(), 'slug', eventSlug] as const,
    fights: () => [...eventQueryKeys.all, 'fight'] as const,
    fight: (fightId: number) => [...eventQueryKeys.fights(), fightId] as const,
} as const;
