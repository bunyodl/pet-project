import type { Href } from 'expo-router';

import { routes } from '@/shared/config/routes';

export function getWeightClassHref(weightClass: string): Href {
    return routes.fromPath(
        `${routes.rankings}?weightClass=${encodeURIComponent(weightClass)}`,
    );
}
