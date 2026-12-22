import { useQueryClient } from '@tanstack/react-query';

import { eventQueryKeys } from '@/entities/event';
import { fighterQueryKeys } from '@/entities/fighter';
import { organizationQueryKeys } from '@/entities/organization';

import { PAGE_SIZE } from '../../config/search-limits';
import { buildResultRows } from '../../lib/build-result-rows';
import type { SearchKind, SearchScope } from '../../types/search-scope.type';
import {
    useInfiniteEvents,
    useInfiniteFighters,
    useInfiniteOrganizations,
} from './use-infinite-search';

type UseSearchResultsOptions = {
    query: string;
    scope: SearchScope;
};

export function useSearchResults({ query, scope }: UseSearchResultsOptions) {
    const queryClient = useQueryClient();
    const options = (kind: SearchKind) => ({
        searchQuery: query,
        enabled: scope === 'all' || scope === kind,
        initialPageSize: PAGE_SIZE,
        pageSize: PAGE_SIZE,
    });
    const searches = {
        fighters: useInfiniteFighters(options('fighters')),
        events: useInfiniteEvents(options('events')),
        organizations: useInfiniteOrganizations(options('organizations')),
    };
    const active =
        scope === 'all' ? Object.values(searches) : [searches[scope]];
    const scoped = scope === 'all' ? undefined : searches[scope];

    const retry = () =>
        Promise.all(
            [
                fighterQueryKeys.search(query),
                eventQueryKeys.search(query),
                organizationQueryKeys.search(query),
            ].map(queryKey =>
                queryClient.refetchQueries({
                    queryKey,
                    predicate: found => found.state.status !== 'success',
                }),
            ),
        );

    return {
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
