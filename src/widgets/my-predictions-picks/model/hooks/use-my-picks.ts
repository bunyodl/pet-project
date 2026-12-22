import { useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';

import { useScorecards } from '@/features/score-fight';

import {
    predictionQueryKeys,
    type UserPicksStatus,
    useGetUserPicksInfinite,
} from '@/entities/prediction';

import { isFeatureEnabled } from '@/shared/config/feature-flags/is-feature-enabled';
import { useIsOnline } from '@/shared/hooks/use-is-online';
import { usePullToRefresh } from '@/shared/hooks/use-pull-to-refresh';

import { buildTabs } from '../../lib/build-tabs';
import { eventNamesByFight, toPickItems } from '../../lib/to-pick-items';
import type { PicksListItem, PicksTab } from '../../types/pick-row.type';

function scorecardsOn(): boolean {
    return (
        isFeatureEnabled('roundScoringLive') ||
        isFeatureEnabled('roundScoringAfterFight')
    );
}

export function useMyPicks(refetchHeader: () => Promise<unknown>) {
    const queryClient = useQueryClient();
    const online = useIsOnline();
    const [picked, setPicked] = useState<PicksTab>('active');
    const cardsOn = scorecardsOn();
    const active = useGetUserPicksInfinite('active');
    const past = useGetUserPicksInfinite('past');
    const scorecards = useScorecards();
    const refetchPicks = () =>
        queryClient.refetchQueries({ queryKey: predictionQueryKeys.picks() });
    const refresh = usePullToRefresh(
        refetchPicks,
        refetchHeader,
        scorecards.refetch,
    );
    const loaded = (status: UserPicksStatus) =>
        queryClient.getQueryData(predictionQueryKeys.picksInfinite(status)) !==
        undefined;

    const tab: PicksTab = picked === 'cards' && !cardsOn ? 'active' : picked;
    const names = eventNamesByFight([...active.data, ...past.data]);
    const list = tab === 'past' ? past : active;
    const items: PicksListItem[] =
        tab === 'cards'
            ? (scorecards.data ?? []).map(card => ({
                  kind: 'card',
                  key: `card-${String(card.fightId)}`,
                  card,
                  eventName: names.get(card.fightId) ?? null,
              }))
            : toPickItems(list.data, tab);
    const cardsTab = tab === 'cards';
    const offline = !cardsTab && !online && !loaded(tab);
    const failed = cardsTab ? scorecards.isError : list.error !== null;
    const loading = cardsTab
        ? scorecards.isPending
        : list.isLoading || (online && !failed && !loaded(tab));

    return {
        tab,
        setTab: setPicked,
        tabs: buildTabs({
            active: {
                events: loaded('active') ? active.data : undefined,
                hasMore: active.hasNextPage,
            },
            past: {
                events: loaded('past') ? past.data : undefined,
                hasMore: past.hasNextPage,
            },
            cards: cardsOn ? { count: scorecards.data?.length } : null,
        }),
        items,
        status: offline
            ? 'offline'
            : loading
              ? 'loading'
              : failed && items.length === 0
                ? 'error'
                : 'ready',
        retry: () => void (cardsTab ? scorecards.refetch() : refetchPicks()),
        endReached: cardsTab ? null : list,
        ...refresh,
    } as const;
}
