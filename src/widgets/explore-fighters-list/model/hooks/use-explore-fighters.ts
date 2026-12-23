import { useState } from 'react';

import { useFollowing } from '@/features/follow';

import { usePullToRefresh } from '@/shared/hooks/use-pull-to-refresh';

import { ALL_CLASSES, LOAD_ERROR_MESSAGE } from '../../config/explore-fighters-config';
import { buildSummary } from '../../lib/build-summary';
import { buildWeightClassOptions } from '../../lib/build-weight-class-options';
import { sortFollowedFirst } from '../../lib/sort-followed-first';
import { toFighterItem } from '../../lib/to-fighter-item';
import { useFightersQuery } from './use-fighters-query';

type FightersQuery = ReturnType<typeof useFightersQuery>;

function loadErrorMessage(query: FightersQuery): string | null {
    if (query.fighters.length > 0) {
        return null;
    }
    return query.error || query.waitsOffline ? LOAD_ERROR_MESSAGE : null;
}

export function useExploreFighters(pickedClass: string) {
    const [frozenFollowed, setFrozenFollowed] = useState<Set<string> | null>(null);
    const query = useFightersQuery();
    const followed = useFollowing('fighter');
    const { refreshing, onRefresh } = usePullToRefresh(query.refetch);

    const options = buildWeightClassOptions(query.fighters);
    const weightClass = options.some(option => option.value === pickedClass)
        ? pickedClass
        : ALL_CLASSES;
    const filtering = weightClass !== ALL_CLASSES;

    const visible = query.fighters
        .filter(fighter => !filtering || fighter.fightingRecord?.weightClass === weightClass)
        .map(toFighterItem);
    const items = frozenFollowed ? sortFollowedFirst(visible, frozenFollowed) : visible;

    const toggleMostFollowed = () =>
        setFrozenFollowed(current => (current ? null : new Set(followed.map(item => item.slug))));

    const { total } = query;
    const shownClass = filtering ? weightClass : null;

    return {
        items,
        mostFollowed: frozenFollowed !== null,
        toggleMostFollowed,
        options,
        weightClass,
        filtering,
        summary:
            total === null
                ? null
                : buildSummary({ weightClass: shownClass, shown: items.length, total }),
        isLoading: query.isLoading && query.fighters.length === 0,
        errorMessage: loadErrorMessage(query),
        hasNextPage: query.hasNextPage,
        isFetchingNextPage: query.isFetchingNextPage,
        fetchNextPage: query.fetchNextPage,
        refetch: query.refetch,
        refreshing,
        onRefresh,
    };
}
