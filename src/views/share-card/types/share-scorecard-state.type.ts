import type { ScorecardShareData } from '@/features/share-card';

export type ShareScorecardState =
    | { status: 'pending' }
    | { status: 'none' }
    | { status: 'ready'; card: ScorecardShareData };
