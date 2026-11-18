import { type QueryClient, useQuery } from '@tanstack/react-query';

import { isErrorResponse } from '@/shared/utils/is-error-response';

import { getEventPredictionStats } from '../../api/get-event-prediction-stats.api';
import { predictionQueryKeys } from '../query-keys';

// 60s to match the API-edge s-maxage=60; the edge copy is purged on grading, not per vote.
const PREDICTION_STATS_STALE_TIME_MS = 1000 * 60;
const PREDICTION_STATS_REFETCH_INTERVAL_MS = 1000 * 60 * 60;

interface UseGetEventPredictionStatsParam {
    eventSlug: string;
    enabled: boolean;
}

async function fetchEventPredictionStats(
    eventSlug: string,
    bypassEdgeCache = false,
) {
    const response = await getEventPredictionStats({
        eventSlug,
        bypassEdgeCache,
    });

    if (isErrorResponse(response)) {
        throw new Error(
            response.message || 'Failed to fetch event prediction stats',
        );
    }

    return response.data;
}

export function useGetEventPredictionStats({
    eventSlug,
    enabled,
}: UseGetEventPredictionStatsParam) {
    return useQuery({
        queryKey: predictionQueryKeys.eventStats(eventSlug),
        queryFn: () => fetchEventPredictionStats(eventSlug),
        staleTime: PREDICTION_STATS_STALE_TIME_MS,
        refetchInterval: enabled ? PREDICTION_STATS_REFETCH_INTERVAL_MS : false,
        refetchIntervalInBackground: false,
        enabled,
    });
}

/**
 * Refetches event stats past the edge cache, so the voter sees their own vote.
 * A plain invalidation would get the edge copy cached before the vote.
 */
export async function refreshEventPredictionStats(
    queryClient: QueryClient,
    eventSlug: string,
) {
    const queryKey = predictionQueryKeys.eventStats(eventSlug);

    // A fetch already in flight was sent before this vote, and prefetch would reuse it.
    await queryClient.cancelQueries({ queryKey, exact: true });
    await queryClient.prefetchQuery({
        queryKey,
        queryFn: () => fetchEventPredictionStats(eventSlug, true),
        staleTime: 0,
    });
}
