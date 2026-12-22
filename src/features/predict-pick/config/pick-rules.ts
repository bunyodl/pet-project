import type { PredictedMethod } from '@/entities/prediction';

export const PICK_METHODS: readonly PredictedMethod[] = [
    'KO/TKO',
    'Submission',
    'Decision',
];

export const WINNER_XP = 10;
export const METHOD_XP = 5;
export const UNDERDOG_XP = 5;

export const CLOCK_STEP_MS = 60_000;
export const BOLD_CALL_BELOW_PERCENT = 50;

export const SHEET_CLASS = 'gap-4 rounded-t-[24px]';
