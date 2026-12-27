import type { Href } from 'expo-router';

import type { RecentView } from '@/features/recently-viewed';

import { entityHref } from '@/shared/config/entity-href';

export function getRecentViewHref({ kind, slug }: RecentView): Href | null {
    if (kind === 'fighter') {
        return entityHref.fighter(slug);
    }
    if (kind === 'event') {
        return entityHref.event(slug);
    }

    return entityHref.organization(slug);
}
