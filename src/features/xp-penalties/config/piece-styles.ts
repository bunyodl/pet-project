import type { BreakdownTone } from '../types/breakdown-row.type';

export const BREAKDOWN_DOT: Record<BreakdownTone, string> = {
    win: 'bg-fighter-won',
    loss: 'bg-destructive',
    neutral: 'bg-text-disabled',
};

export const BREAKDOWN_VALUE: Record<BreakdownTone, string> = {
    win: 'text-win',
    loss: 'text-loss',
    neutral: 'text-text-secondary',
};

const BAR_GAP = 8;
const BAR_HEIGHT = 10;
const TICK_OVERHANG = 5;

export const FLOOR_TICK_TOP = -(BAR_GAP + BAR_HEIGHT + TICK_OVERHANG);
