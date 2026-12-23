import { useQueryClient } from '@tanstack/react-query';

import { eventQueryKeys } from '@/entities/event';
import { fighterQueryKeys } from '@/entities/fighter';
import { organizationQueryKeys } from '@/entities/organization';

import { isFeatureEnabled } from '@/shared/config/feature-flags/is-feature-enabled';
import { requireOnline } from '@/shared/lib/offline/require-online';

import { PAGE_SIZE } from '../../config/search-limits';
import { SEARCH_SCOPES } from '../../config/search-scopes';
import { buildResultRows } from '../../lib/build-result-rows';
import type { SearchKind, SearchScope } from '../../types/search-scope.type';
import {
    useInfiniteEvents,
    useInfiniteFighters,
    useInfiniteOrganizations,
} from './use-infinite-search';

const SEARCH_KEYS = {
    fighters: fighterQueryKeys.search,
    events: eventQueryKeys.search,
    organizations: organizationQueryKeys.search,
} satisfies Record<SearchKind, (query: string) => unknown>;

const SEARCH_KINDS = Object.keys(SEARCH_KEYS) as SearchKind[];

interface UseSearchResultsOptions {
    query: string;
    scope: SearchScope;
}

export function useSearchResults({ query, scope }: UseSearchResultsOptions) {
    const queryClient = useQueryClient();
    const kinds = SEARCH_KINDS.filter(kind => isFeatureEnabled(kind));
    const options = (kind: SearchKind) => ({
        searchQuery: query,
        enabled: kinds.includes(kind) && (scope === 'all' || scope === kind),
        initialPageSize: PAGE_SIZE,
        pageSize: PAGE_SIZE,
    });
    const searches = {
        fighters: useInfiniteFighters(options('fighters')),
        events: useInfiniteEvents(options('events')),
        organizations: useInfiniteOrganizations(options('organizations')),
    };
    const active = scope === 'all' ? kinds.map(kind => searches[kind]) : [searches[scope]];
    const scoped = scope === 'all' ? undefined : searches[scope];

    const retry = () => {
        if (!requireOnline()) {
            return;
        }
        for (const kind of kinds) {
            void queryClient.refetchQueries({
                queryKey: SEARCH_KEYS[kind](query),
                predicate: found => found.state.status !== 'success',
            });
        }
    };

    return {
        scopes: SEARCH_SCOPES.filter(({ value }) => value === 'all' || kinds.includes(value)),
        rows: buildResultRows(scope, {
            fighters: searches.fighters.data,
            events: searches.events.data,
            organizations: searches.organizations.data,
        }),
        isLoading: active.some(search => search.isLoading),
        hasError: active.some(search => search.error !== null),
        hasNextPage: scoped?.hasNextPage ?? false,
        isFetchingNextPage: scoped?.isFetchingNextPage ?? false,
        fetchNextPage: () => scoped?.fetchNextPage(),
        retry,
    };
}
