import type { QueryClient } from '@tanstack/react-query';
import type { Href } from 'expo-router';

import type { FeedNotificationTarget } from '@/shared/api/mock/notifications-feed/notifications-feed';
import { entityHref } from '@/shared/config/entity-href';
import { routes } from '@/shared/config/routes';
import { reportError } from '@/shared/lib/error-reporter';

import { getFirstFighterSlug, getFirstUpcomingEventSlug } from '../api/get-first-target-slug.api';
import { notificationsFeedKeys } from './query-keys';

const TARGET_STALE_MS = 5 * 60_000;

function hrefFor(type: FeedNotificationTarget['type'], slug: string): Href {
    return (
        (type === 'event' ? entityHref.event(slug) : entityHref.fighter(slug)) ?? routes.eventsHub
    );
}

export async function resolveTargetHref(
    queryClient: QueryClient,
    target: FeedNotificationTarget,
): Promise<Href> {
    if (target.slug) {
        return hrefFor(target.type, target.slug);
    }
    try {
        const slug = await queryClient.fetchQuery({
            queryKey: notificationsFeedKeys.target(target.type),
            queryFn: target.type === 'event' ? getFirstUpcomingEventSlug : getFirstFighterSlug,
            staleTime: TARGET_STALE_MS,
            networkMode: 'always',
        });
        if (slug) {
            return hrefFor(target.type, slug);
        }
    } catch (error) {
        reportError(error);
    }
    return routes.eventsHub;
}
