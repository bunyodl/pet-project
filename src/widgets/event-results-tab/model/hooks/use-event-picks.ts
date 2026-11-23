import { useGetUserEventPredictions } from '@/entities/prediction';

import { isFeatureEnabled } from '@/shared/config/feature-flags/is-feature-enabled';

export function useEventPicks(eventSlug: string) {
    return useGetUserEventPredictions(
        eventSlug,
        isFeatureEnabled('predictions'),
    );
}
