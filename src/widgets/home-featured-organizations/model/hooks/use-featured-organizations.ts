import { useQuery, useQueryClient } from '@tanstack/react-query';

import { useGetEventsInfinite } from '@/entities/event';
import {
    getOrganizations,
    organizationQueryKeys,
} from '@/entities/organization';

import { unwrap } from '@/shared/api/unwrap';

import { pickFeaturedOrganizations } from '../../lib/pick-featured-organizations';
import type { FeaturedOrganization } from '../../types/featured-organization.type';

const EVENT_PARAMS = { status: 'scheduled', dateAsc: true } as const;
const ORGANIZATION_LIMIT = 10;
const QUERY_KEY = [
    ...organizationQueryKeys.lists(),
    'home',
    ORGANIZATION_LIMIT,
];

type FeaturedOrganizationsState =
    | { status: 'loading' }
    | { status: 'error'; retry: () => void }
    | { status: 'empty' }
    | { status: 'ready'; organizations: FeaturedOrganization[] };

export function useFeaturedOrganizations(): FeaturedOrganizationsState {
    const queryClient = useQueryClient();
    const events = useGetEventsInfinite(EVENT_PARAMS, { initialPageSize: 10 });
    const organizations = useQuery({
        queryKey: QUERY_KEY,
        queryFn: async () =>
            unwrap(
                await getOrganizations({ limit: ORGANIZATION_LIMIT }),
                'Failed to fetch organizations',
            ).organizations,
    });

    const retry = () => {
        void queryClient.refetchQueries({ queryKey: QUERY_KEY });
    };

    if (organizations.error && !organizations.data) {
        return { status: 'error', retry };
    }
    if (organizations.isLoading || events.isLoading) {
        return { status: 'loading' };
    }
    const picked = pickFeaturedOrganizations(
        organizations.data ?? [],
        events.events,
    );
    if (picked.length === 0) {
        return { status: 'empty' };
    }
    return { status: 'ready', organizations: picked };
}
