import type { QueryKey } from '@tanstack/react-query';

import { eventQueryKeys, getEvents } from '@/entities/event';
import { fighterQueryKeys, getFighters } from '@/entities/fighter';
import { getOrganizations, organizationQueryKeys } from '@/entities/organization';

import { unwrap } from '@/shared/api/unwrap';
import {
    type InfiniteQueryPage,
    type PaginationParams,
    type UseInfiniteEntityQueryResult,
    useInfiniteEntityQuery,
} from '@/shared/hooks/use-infinite-entity-query';

import { MIN_QUERY_LENGTH } from '../../config/search-limits';
import { toEventResult } from '../../lib/to-event-result';
import { toFighterResult } from '../../lib/to-fighter-result';
import { toOrganizationResult } from '../../lib/to-organization-result';
import type {
    EventSearchResult,
    FighterSearchResult,
    OrganizationSearchResult,
    SearchResult,
} from '../../types/search-result.type';

interface UseInfiniteSearchOptions {
    searchQuery: string;
    enabled?: boolean;
    initialPageSize?: number;
    pageSize?: number;
}

interface SearchConfig<TParams, TResult extends SearchResult> {
    queryKey: (query: string) => QueryKey;
    toParams: (query: string) => TParams;
    fetchPage: (params: TParams & PaginationParams) => Promise<InfiniteQueryPage<TResult>>;
}

function useInfiniteSearch<TParams, TResult extends SearchResult>(
    { searchQuery, enabled = true, initialPageSize, pageSize }: UseInfiniteSearchOptions,
    config: SearchConfig<TParams, TResult>,
): UseInfiniteEntityQueryResult<TResult> {
    const query = searchQuery.trim();

    return useInfiniteEntityQuery<TResult, TParams>({
        queryKey: config.queryKey(query),
        queryFn: config.fetchPage,
        params: config.toParams(query),
        enabled: enabled && query.length >= MIN_QUERY_LENGTH,
        initialPageSize,
        pageSize,
        meta: { persist: false },
    });
}

const eventsSearch: SearchConfig<{ fullName: string }, EventSearchResult> = {
    queryKey: eventQueryKeys.search,
    toParams: fullName => ({ fullName }),
    fetchPage: async ({ fullName, limit, offset }) => {
        const page = unwrap(
            await getEvents({ fullName, limit, offset }),
            "We couldn't load events. Try again.",
        );

        return {
            data: page.events.map(toEventResult),
            totalCount: page.eventCount,
        };
    },
};

const fightersSearch: SearchConfig<{ name: string; nickname: string }, FighterSearchResult> = {
    queryKey: fighterQueryKeys.search,
    toParams: query => ({ name: query, nickname: query }),
    fetchPage: async ({ name, nickname, limit, offset }) => {
        const page = unwrap(
            await getFighters({ name, nickname, limit, offset }),
            "We couldn't load fighters. Try again.",
        );

        return {
            data: page.fighters.map(toFighterResult),
            totalCount: page.fightersCount,
        };
    },
};

const organizationsSearch: SearchConfig<{ name: string; alias: string }, OrganizationSearchResult> =
    {
        queryKey: organizationQueryKeys.search,
        toParams: query => ({ name: query, alias: query }),
        fetchPage: async ({ name, alias, limit, offset }) => {
            const page = unwrap(
                await getOrganizations({ name, alias, limit, offset }),
                "We couldn't load organizations. Try again.",
            );

            return {
                data: page.organizations.map(toOrganizationResult),
                totalCount: page.organizationsCount,
            };
        },
    };

export const useInfiniteEvents = (options: UseInfiniteSearchOptions) =>
    useInfiniteSearch(options, eventsSearch);

export const useInfiniteFighters = (options: UseInfiniteSearchOptions) =>
    useInfiniteSearch(options, fightersSearch);

export const useInfiniteOrganizations = (options: UseInfiniteSearchOptions) =>
    useInfiniteSearch(options, organizationsSearch);
