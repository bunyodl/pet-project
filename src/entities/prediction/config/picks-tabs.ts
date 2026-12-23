import type { ArrayValues } from '@/shared/types/utility-types';

export const PICKS_TABS = [
    { value: 'active', label: 'Active picks', countKey: 'activePicksCount' },
    { value: 'past', label: 'Past picks', countKey: 'pastPicksCount' },
] as const;

export type UserPicksStatus = ArrayValues<typeof PICKS_TABS>['value'];
