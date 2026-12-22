import { useState } from 'react';

import { useFollowing } from '@/features/follow';

import { usePullToRefresh } from '@/shared/hooks/use-pull-to-refresh';
import { OFFLINE_ACTION_MESSAGE } from '@/shared/lib/offline/require-online';

import {
    ALL_CLASSES,
    LOAD_ERROR_MESSAGE,
} from '../../config/explore-fighters-config';
import { buildSummary } from '../../lib/build-summary';
import { buildWeightClassOptions } from '../../lib/build-weight-class-options';
import { sortFollowedFirst } from '../../lib/sort-followed-first';
import { toFighterItem } from '../../lib/to-fighter-item';
import { useFightersQuery } from './use-fighters-query';

export function useExploreFighters(pickedClass: string) {
    const [frozenFollowed, setFrozenFollowed] = useState<Set<string> | null>(
        null,
    );
    const query = useFightersQuery();
    const followed = useFollowing('fighter');
    const { refreshing, onRefresh } = usePullToRefresh(query.refetch);

    const options = buildWeightClassOptions(query.fighters);
    const weightClass = options.some(option => option.value === pickedClass)
        ? pickedClass
        : ALL_CLASSES;
    const filtering = weightClass !== ALL_CLASSES;

    const visible = query.fighters
        .filter(
            fighter =>
                !filtering ||
                fighter.fightingRecord?.weightClass === weightClass,
        )
        .map(toFighterItem);
    const items = frozenFollowed
        ? sortFollowedFirst(visible, frozenFollowed)
        : visible;

    const toggleMostFollowed = () =>
        setFrozenFollowed(current =>
            current ? null : new Set(followed.map(item => item.slug)),
        );

    let errorMessage: string | null = null;
    if (query.fighters.length === 0) {
        if (query.error) errorMessage = LOAD_ERROR_MESSAGE;
        else if (query.waitsOffline) errorMessage = OFFLINE_ACTION_MESSAGE;
    }

    return {
        items,
        mostFollowed: frozenFollowed !== null,
        toggleMostFollowed,
        options,
        weightClass,
        filtering,
        summary:
            query.total === null
                ? null
                : buildSummary({
                      weightClass: filtering ? weightClass : null,
                      shown: items.length,
                      total: query.total,
                  }),
        isLoading: query.isLoading && query.fighters.length === 0,
        errorMessage,
        hasNextPage: query.hasNextPage,
        isFetchingNextPage: query.isFetchingNextPage,
        fetchNextPage: query.fetchNextPage,
        refetch: query.refetch,
        refreshing,
        onRefresh,
    };
}
