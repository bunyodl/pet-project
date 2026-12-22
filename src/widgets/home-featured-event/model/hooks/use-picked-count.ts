import { useGetUserEventPredictions } from '@/entities/prediction';

export function usePickedCount(
    eventSlug: string,
    enabled: boolean,
): number | null {
    const { data } = useGetUserEventPredictions(eventSlug, enabled);
    return data ? data.predictions.length : null;
}
