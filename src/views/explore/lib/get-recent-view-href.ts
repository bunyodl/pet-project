import type { Href } from 'expo-router';

import type { RecentView } from '@/features/recently-viewed';

import { routes } from '@/shared/config/routes';

export function getRecentViewHref({ kind, slug }: RecentView): Href {
    if (kind === 'fighter') {
        return routes.fighter(slug);
    }
    if (kind === 'event') {
        return routes.event(slug);
    }

    return routes.organization(slug);
}
