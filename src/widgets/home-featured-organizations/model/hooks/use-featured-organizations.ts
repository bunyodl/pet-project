import { useQueries, useQuery, useQueryClient } from '@tanstack/react-query';

import { useGetEventsInfinite } from '@/entities/event';
import {
    getOrganizationDetails,
    getOrganizations,
    organizationQueryKeys,
} from '@/entities/organization';

import { unwrap } from '@/shared/api/unwrap';

import {
    MAX_ORGANIZATIONS,
    pickOrganizationSlugs,
    toFeatured,
} from '../../lib/pick-featured-organizations';
import type { FeaturedOrganization } from '../../types/featured-organization.type';

const EVENT_PARAMS = { status: 'scheduled', dateAsc: true } as const;
const DETAILS_STALE_TIME_MS = 1000 * 60 * 5;
const FALLBACK_PARAMS = { limit: MAX_ORGANIZATIONS };

type FeaturedOrganizationsState =
    | { status: 'loading' }
    | { status: 'error'; retry: () => void }
    | { status: 'empty' }
    | { status: 'ready'; organizations: FeaturedOrganization[] };

function useOrganizationDetails(slugs: readonly string[]) {
    return useQueries({
        queries: slugs.map(organizationSlug => ({
            queryKey: organizationQueryKeys.detail({ organizationSlug }),
            queryFn: async () =>
                unwrap(
                    await getOrganizationDetails({ organizationSlug }),
                    "We couldn't load this organization. Try again.",
                ),
            staleTime: DETAILS_STALE_TIME_MS,
        })),
    });
}

function useFallbackOrganizations(enabled: boolean) {
    return useQuery({
        queryKey: organizationQueryKeys.list(FALLBACK_PARAMS),
        queryFn: async () =>
            unwrap(
                await getOrganizations(FALLBACK_PARAMS),
                "We couldn't load organizations. Try again.",
            ),
        select: data => data.organizations,
        enabled,
    });
}

export function useFeaturedOrganizations(): FeaturedOrganizationsState {
    const queryClient = useQueryClient();
    const events = useGetEventsInfinite(EVENT_PARAMS, { initialPageSize: 10 });
    const slugs = pickOrganizationSlugs(events.events);
    const details = useOrganizationDetails(slugs);
    const fallback = useFallbackOrganizations(!events.isLoading && slugs.length === 0);

    const retry = () => {
        void queryClient.refetchQueries({
            queryKey: organizationQueryKeys.all,
            type: 'active',
            predicate: query => query.state.status === 'error',
        });
    };

    const allDetailsFailed =
        details.length > 0 && details.every(detail => detail.error && !detail.data);
    const fallbackFailed = fallback.error && !fallback.data;
    if (allDetailsFailed || fallbackFailed) {
        return { status: 'error', retry };
    }
    if (events.isLoading || details.some(detail => detail.isLoading) || fallback.isLoading) {
        return { status: 'loading' };
    }
    const organizations =
        slugs.length > 0
            ? details.flatMap(detail =>
                  detail.data ? [toFeatured(detail.data.organizationDetails)] : [],
              )
            : (fallback.data ?? []).map(toFeatured);
    if (organizations.length === 0) {
        return { status: 'empty' };
    }
    return { status: 'ready', organizations };
}
