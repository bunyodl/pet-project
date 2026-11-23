import type { RecentViewKind } from '@/features/recently-viewed';

export const WEIGHT_CLASSES = [
    'Strawweight',
    'Flyweight',
    'Bantamweight',
    'Featherweight',
    'Lightweight',
    'Welterweight',
    'Middleweight',
    'Heavyweight',
] as const;

export const RECENT_KIND_LABELS: Record<RecentViewKind, string> = {
    fighter: 'Fighter',
    event: 'Event',
    organization: 'Organization',
};

export const COUNT_QUERY = { limit: 1, offset: 0 } as const;
export const COUNT_STALE_TIME_MS = 1000 * 60 * 5;
export const TRENDING_SKELETON_ROWS = [1, 2, 3, 4];
