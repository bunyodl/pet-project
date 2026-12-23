import type { Href } from 'expo-router';

import { isFeatureEnabled } from '@/shared/config/feature-flags/is-feature-enabled';
import { routes } from '@/shared/config/routes';

export function getBreakdownHref(eventSlug: string): Href | null {
    if (isFeatureEnabled('recap')) {
        return routes.recap(eventSlug);
    }
    return isFeatureEnabled('myPredictions') ? routes.predictions : null;
}
