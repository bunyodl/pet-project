import type { QueryKey } from '@tanstack/react-query';

import { eventQueryKeys, getEvents } from '@/entities/event';
import { fighterQueryKeys, getFighters } from '@/entities/fighter';
import {
    getOrganizations,
    organizationQueryKeys,
} from '@/entities/organization';

import { unwrap } from '@/shared/api/unwrap';
import {
    type InfiniteQueryPage,
    type PaginationParams,
    type UseInfiniteEntityQueryResult,
    useInfiniteEntityQuery,
} from '@/shared/hooks/use-infinite-entity-query';
import { formatCompactDateTime } from '@/shared/utils/date-formatters';
import { initialsFormatter } from '@/shared/utils/initials-formatter';

import type { SearchResultEntity } from '../model/types';

const MIN_QUERY_LENGTH = 2;

interface UseInfiniteSearchOptions {
    searchQuery: string;
    enabled?: boolean;
    initialPageSize?: number;
    pageSize?: number;
}

interface SearchConfig<TParams> {
    queryKey: (query: string) => QueryKey;
    toParams: (query: string) => TParams;
    fetchPage: (
        params: TParams & PaginationParams,
    ) => Promise<InfiniteQueryPage<SearchResultEntity>>;
}

function useInfiniteSearch<TParams>(
    {
        searchQuery,
        enabled = true,
        initialPageSize,
        pageSize,
    }: UseInfiniteSearchOptions,
    config: SearchConfig<TParams>,
): UseInfiniteEntityQueryResult<SearchResultEntity> {
    const query = searchQuery.trim();

    return useInfiniteEntityQuery<SearchResultEntity, TParams>({
        queryKey: config.queryKey(query),
        queryFn: config.fetchPage,
        params: config.toParams(query),
        enabled: enabled && query.length >= MIN_QUERY_LENGTH,
        initialPageSize,
        pageSize,
        // Search results are not saved on the phone (R71).
        meta: { persist: false },
    });
}

const eventsSearch: SearchConfig<{ fullName: string }> = {
    queryKey: eventQueryKeys.search,
    toParams: fullName => ({ fullName }),
    fetchPage: async ({ fullName, limit, offset }) => {
        const page = unwrap(
            await getEvents({ fullName, limit, offset }),
            'Failed to fetch events',
        );

        return {
            data: page.events.map(event => ({
                id: event.id,
                slug: event.slug,
                title: event.name,
                subtitle: formatCompactDateTime(event.date, event.time),
                initials: initialsFormatter(event.fullName),
                link: `/events/${event.slug}`,
                imageUrl: event.posterURI ?? event.bannerURI ?? '',
            })),
            totalCount: page.eventCount,
        };
    },
};

// The API ORs name and nickname when both are sent, so the query goes as both.
const fightersSearch: SearchConfig<{ name: string; nickname: string }> = {
    queryKey: fighterQueryKeys.search,
    toParams: query => ({ name: query, nickname: query }),
    fetchPage: async ({ name, nickname, limit, offset }) => {
        const page = unwrap(
            await getFighters({ name, nickname, limit, offset }),
            'Failed to fetch fighters',
        );

        return {
            data: page.fighters.map(fighter => ({
                id: fighter.id,
                slug: fighter.slug,
                title: fighter.fullName,
                subtitle: fighter.nickname,
                initials: initialsFormatter(fighter.fullName),
                link: `/fighters/${fighter.slug}`,
                imageUrl: fighter.profilePicURI ?? '',
            })),
            totalCount: page.fightersCount,
        };
    },
};

const organizationsSearch: SearchConfig<{ name: string; alias: string }> = {
    queryKey: organizationQueryKeys.search,
    toParams: query => ({ name: query, alias: query }),
    fetchPage: async ({ name, alias, limit, offset }) => {
        const page = unwrap(
            await getOrganizations({ name, alias, limit, offset }),
            'Failed to fetch organizations',
        );

        return {
            data: page.organizations.map(org => ({
                id: org.id,
                slug: org.slug,
                title: org.fullName,
                subtitle: org.alias,
                initials: initialsFormatter(org.fullName),
                link: `/organizations/${org.slug}`,
                imageUrl: org.logoURI ?? '',
            })),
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
