import type { FilterChipOption } from '@/shared/ui/filter-chips';

export type AchievementFilter =
    | 'all'
    | 'common'
    | 'rare'
    | 'epic'
    | 'legendary'
    | 'hidden';

export const FILTER_OPTIONS: FilterChipOption<AchievementFilter>[] = [
    { value: 'all', label: 'All' },
    { value: 'common', label: 'Common' },
    { value: 'rare', label: 'Rare' },
    { value: 'epic', label: 'Epic' },
    { value: 'legendary', label: 'Legendary' },
    { value: 'hidden', label: 'Hidden' },
];

export const SKELETON_GROUPS = ['first', 'second', 'third'];
export const SKELETON_CELLS = ['a', 'b', 'c'];
