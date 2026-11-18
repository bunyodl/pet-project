import { fighterQueryKeys, getFighters } from '@/entities/fighter';

import {
    type UseInfiniteEntityQueryResult,
    useInfiniteEntityQuery,
} from '@/shared/hooks/use-infinite-entity-query';
import { initialsFormatter } from '@/shared/utils/initials-formatter';
import { isErrorResponse } from '@/shared/utils/is-error-response';

import type { SearchResultEntity } from '../../model/types';

interface UseInfiniteFightersOptions {
    /** Search query matched against fighter full name and nickname */
    searchQuery: string;
    /** Whether the query should execute */
    enabled?: boolean;
    /** Number of items to fetch on first page */
    initialPageSize?: number;
    /** Number of items to fetch on subsequent pages */
    pageSize?: number;
}

export function useInfiniteFighters({
    searchQuery,
    enabled = true,
    initialPageSize,
    pageSize,
}: UseInfiniteFightersOptions): UseInfiniteEntityQueryResult<SearchResultEntity> {
    const trimmedQuery = searchQuery.trim();
    const shouldSearch = trimmedQuery.length >= 2;

    // The API matches name against fullName and nickname against nickname,
    // OR-ing them when both are present, so the query is sent as both.
    return useInfiniteEntityQuery<
        SearchResultEntity,
        { name: string; nickname: string }
    >({
        queryKey: fighterQueryKeys.search(trimmedQuery),
        queryFn: async ({ limit, offset, name, nickname }) => {
            const response = await getFighters({
                name,
                nickname,
                limit,
                offset,
            });

            if (isErrorResponse(response)) {
                throw new Error(response.message || 'Failed to fetch fighters');
            }

            const fighters: SearchResultEntity[] = response.data.fighters.map(
                fighter => ({
                    id: fighter.id,
                    slug: fighter.slug,
                    title: fighter.fullName,
                    subtitle: fighter.nickname,
                    initials: initialsFormatter(fighter.fullName),
                    link: `/fighters/${fighter.slug}`,
                    imageUrl: fighter.profilePicURI ?? '',
                }),
            );

            return {
                data: fighters,
                totalCount: response.data.fightersCount,
            };
        },
        params: { name: trimmedQuery, nickname: trimmedQuery },
        enabled: enabled && shouldSearch,
        initialPageSize,
        pageSize,
        // Search results are not saved on the phone (R71).
        meta: { persist: false },
    });
}
