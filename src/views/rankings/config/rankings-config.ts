import type { RankMovement } from '@/shared/api/mock/rankings/rankings';
import type { FilterChipOption } from '@/shared/ui/filter-chips';

export const WEIGHT_CLASSES = [
    'Strawweight',
    'Flyweight',
    'Bantamweight',
    'Featherweight',
    'Lightweight',
    'Welterweight',
    'Middleweight',
    'Light Heavyweight',
    'Heavyweight',
] as const;

export type WeightClass = (typeof WEIGHT_CLASSES)[number];

export const DEFAULT_WEIGHT_CLASS: WeightClass = 'Lightweight';

export const WEIGHT_CLASS_OPTIONS: FilterChipOption<WeightClass>[] = WEIGHT_CLASSES.map(value => ({
    value,
    label: value,
}));

export const SKELETON_ROWS = [1, 2, 3, 4, 5, 6, 7, 8];

export const MOVEMENT_TONES: Record<RankMovement['kind'], { box: string; text: string }> = {
    up: { box: 'bg-win-bg', text: 'text-win' },
    new: { box: 'bg-win-bg', text: 'text-win' },
    down: { box: 'bg-loss-bg', text: 'text-loss' },
    same: { box: 'bg-surface', text: 'text-text-muted' },
};
