import type { Scorecard } from '@/features/score-fight';

export type PicksTab = 'active' | 'past' | 'cards';

export type PicksStatus = 'loading' | 'error' | 'offline' | 'ready';

export type PickTone = 'pending' | 'win' | 'loss' | 'neutral' | 'live';

export interface PickBannerData {
    message: string;
    badge: string;
    tone: PickTone;
}

export interface PickRowData {
    key: string;
    fightId: number;
    initials: string;
    imageUri: string | null;
    title: string;
    meta: string;
    banner: PickBannerData;
}

export type PicksListItem =
    | { kind: 'pick'; key: string; eventSlug: string; row: PickRowData }
    | { kind: 'card'; key: string; card: Scorecard; eventName: string | null };
