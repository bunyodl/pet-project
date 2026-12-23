import type { UserPicksEvent } from '@/entities/prediction';

import { TAB_LABELS } from '../config/picks-config';
import type { PicksTab } from '../types/pick-row.type';

interface LoadedPicks {
    events: readonly UserPicksEvent[] | undefined;
    hasMore: boolean;
}

interface BuildTabsParams {
    active: LoadedPicks;
    past: LoadedPicks;
    cards: { count: number | undefined } | null;
}

function picksLabel(label: string, { events, hasMore }: LoadedPicks): string {
    if (events === undefined) {
        return label;
    }
    const count = events.reduce((sum, event) => sum + event.fights.length, 0);
    return `${label} · ${String(count)}${hasMore ? '+' : ''}`;
}

export function buildTabs({
    active,
    past,
    cards,
}: BuildTabsParams): { value: PicksTab; label: string }[] {
    const tabs: { value: PicksTab; label: string }[] = [
        { value: 'active', label: picksLabel(TAB_LABELS.active, active) },
        { value: 'past', label: picksLabel(TAB_LABELS.past, past) },
    ];
    if (!cards) {
        return tabs;
    }
    const label =
        cards.count === undefined
            ? TAB_LABELS.cards
            : `${TAB_LABELS.cards} · ${String(cards.count)}`;
    return [...tabs, { value: 'cards', label }];
}
