import { useState } from 'react';

import type { UserPicksStatus } from '@/entities/prediction';

import { useIsOnline } from '@/shared/hooks/use-is-online';
import { usePullToRefresh } from '@/shared/hooks/use-pull-to-refresh';

import { buildTabs } from '../../lib/build-tabs';
import { picksStatus } from '../../lib/picks-status';
import { eventNamesByFight, toCardItems, toPickItems } from '../../lib/to-pick-items';
import type { PicksListItem, PicksTab } from '../../types/pick-row.type';
import { usePicksQueries } from './use-picks-queries';

type PicksQueries = ReturnType<typeof usePicksQueries>;

function tabsOf({ active, past, scorecards, cardsOn, loaded }: PicksQueries) {
    const loadedPicks = (status: UserPicksStatus, list: PicksQueries['active']) => ({
        events: loaded(status) ? list.data : undefined,
        hasMore: list.hasNextPage,
    });
    return buildTabs({
        active: loadedPicks('active', active),
        past: loadedPicks('past', past),
        cards: cardsOn ? { count: scorecards.data?.length } : null,
    });
}

export function useMyPicks(refetchHeader: () => Promise<unknown>) {
    const online = useIsOnline();
    const [picked, setPicked] = useState<PicksTab>('active');
    const queries = usePicksQueries();
    const { active, past, scorecards, cardsOn, loaded, refetchPicks } = queries;
    const refetchers = cardsOn
        ? [refetchPicks, refetchHeader, scorecards.refetch]
        : [refetchPicks, refetchHeader];
    const refresh = usePullToRefresh(...refetchers);

    const tab: PicksTab = picked === 'cards' && !cardsOn ? 'active' : picked;
    const cardsTab = tab === 'cards';
    const list = tab === 'past' ? past : active;
    const items: PicksListItem[] = cardsTab
        ? toCardItems(scorecards.data ?? [], eventNamesByFight([...active.data, ...past.data]))
        : toPickItems(list.data, tab);
    const failed = cardsTab ? scorecards.isError : list.error !== null;
    const listLoading = !cardsTab && (list.isLoading || (online && !failed && !loaded(tab)));

    return {
        tab,
        setTab: setPicked,
        tabs: tabsOf(queries),
        items,
        status: picksStatus({
            offline: !cardsTab && !online && !loaded(tab),
            loading: cardsTab ? scorecards.isPending : listLoading,
            failed,
            empty: items.length === 0,
        }),
        retry: () => void (cardsTab ? scorecards.refetch() : refetchPicks()),
        endReached: cardsTab ? null : list,
        ...refresh,
    } as const;
}
