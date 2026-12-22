import type { GetUserPicksQuery } from '../api/contracts/get-user-picks.contract';
import type { UserPicksStatus } from '../config/picks-tabs.config';

export const predictionQueryKeys = {
    all: ['prediction'] as const,
    eventStats: (eventSlug: string) =>
        [...predictionQueryKeys.all, 'event-stats', eventSlug] as const,
    fightStats: (fightId: number) =>
        [...predictionQueryKeys.all, 'fight-stats', fightId] as const,
    userEventPredictions: (eventSlug: string) =>
        [
            ...predictionQueryKeys.all,
            'user-event-predictions',
            eventSlug,
        ] as const,
    picks: () => [...predictionQueryKeys.all, 'picks'] as const,
    picksList: (query: GetUserPicksQuery) =>
        [...predictionQueryKeys.picks(), query] as const,
    picksInfinite: (status: UserPicksStatus) =>
        [...predictionQueryKeys.picks(), 'infinite', status] as const,
    profiles: () => [...predictionQueryKeys.all, 'profile'] as const,
    profile: () => [...predictionQueryKeys.profiles(), 'me'] as const,
} as const;
