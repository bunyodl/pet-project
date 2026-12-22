import { useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';

import { useScorecards } from '@/features/score-fight';

import {
    predictionQueryKeys,
    useGetUserPicksInfinite,
} from '@/entities/prediction';

import { isFeatureEnabled } from '@/shared/config/feature-flags/is-feature-enabled';
import { useNow } from '@/shared/hooks/use-now';
import { usePullToRefresh } from '@/shared/hooks/use-pull-to-refresh';

import { CLOCK_STEP_MS, TAB_LABELS } from '../../config/picks-config';
import {
    countLabel,
    eventNamesByFight,
    toPickItems,
} from '../../lib/to-pick-items';
import type { PicksListItem, PicksTab } from '../../types/pick-row.type';

function scorecardsOn(): boolean {
    return (
        isFeatureEnabled('roundScoringLive') ||
        isFeatureEnabled('roundScoringAfterFight')
    );
}

export function useMyPicks(refetchHeader: () => Promise<unknown>) {
    const queryClient = useQueryClient();
    const [picked, setPicked] = useState<PicksTab>('active');
    const now = useNow(CLOCK_STEP_MS);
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

    const tab: PicksTab = picked === 'cards' && !cardsOn ? 'active' : picked;
    const names = eventNamesByFight([...active.data, ...past.data]);
    const list = tab === 'past' ? past : active;
    const cards = scorecards.data ?? [];
    const items: PicksListItem[] =
        tab === 'cards'
            ? cards.map(card => ({
                  kind: 'card',
                  key: `card-${String(card.fightId)}`,
                  card,
                  eventName: names.get(card.fightId) ?? null,
              }))
            : toPickItems(list.data, tab, now);
    const loading = tab === 'cards' ? scorecards.isPending : list.isLoading;
    const failed = tab === 'cards' ? scorecards.isError : list.error !== null;

    return {
        tab,
        setTab: setPicked,
        tabs: [
            {
                value: 'active' as const,
                label: countLabel(
                    TAB_LABELS.active,
                    active.isLoading ? undefined : active.data,
                    active.hasNextPage,
                ),
            },
            {
                value: 'past' as const,
                label: countLabel(
                    TAB_LABELS.past,
                    past.isLoading ? undefined : past.data,
                    past.hasNextPage,
                ),
            },
            ...(cardsOn
                ? [
                      {
                          value: 'cards' as const,
                          label: scorecards.data
                              ? `${TAB_LABELS.cards} · ${String(cards.length)}`
                              : TAB_LABELS.cards,
                      },
                  ]
                : []),
        ],
        items,
        status: loading
            ? 'loading'
            : failed && items.length === 0
              ? 'error'
              : 'ready',
        retry: () =>
            void (tab === 'cards' ? scorecards.refetch() : refetchPicks()),
        endReached: tab === 'cards' ? null : list,
        ...refresh,
    } as const;
}
