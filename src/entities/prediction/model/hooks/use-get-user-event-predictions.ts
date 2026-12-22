import { useQuery } from '@tanstack/react-query';

import { useGetCurrentUser } from '@/shared/hooks/use-get-current-user';

import { getUserEventPrediction } from '../../api/get-user-event-prediction.api';
import { predictionQueryKeys } from '../query-keys';

export function useGetUserEventPredictions(eventSlug: string, enabled = true) {
    const { data: currentUser } = useGetCurrentUser();

    return useQuery({
        queryKey: predictionQueryKeys.userEventPredictions(eventSlug),
        queryFn: () => getUserEventPrediction(eventSlug),
        staleTime: 1000 * 60,
        enabled: enabled && Boolean(currentUser) && Boolean(eventSlug),
    });
}
