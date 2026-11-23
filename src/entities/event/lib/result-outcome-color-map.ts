import type { ResultOutcome } from './get-event-fight-outcome';

export const RESULT_OUTCOME_COLOR_MAP = {
    win: 'text-result-win',
    draw: 'text-result-draw',
    'no-contest': 'text-result-no-contest',
    pending: 'text-muted-foreground',
} as const satisfies Record<ResultOutcome, string>;

export const EVENT_RESULT_OUTCOME_COLOR_MAP = {
    ...RESULT_OUTCOME_COLOR_MAP,
    pending: 'text-background',
} as const satisfies Record<ResultOutcome, string>;
