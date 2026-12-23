const SUBMISSION_FILL = 'bg-sidebar-accent';
const LOSS_FILL = 'bg-fighter-lost';

export const RECORD_NUMBER = 'font-display text-[40px] leading-none tracking-[-1px]';

export const METHOD_SEGMENTS = [
    { key: 'koTko', label: 'KO/TKO', fill: 'bg-primary' },
    { key: 'submissions', label: 'Submission', fill: SUBMISSION_FILL },
    { key: 'decisions', label: 'Decision', fill: 'bg-primary-tint-border' },
] as const;

export const LOSS_SEGMENT = { label: 'Losses', fill: LOSS_FILL } as const;

export const LAST_FIVE_STYLE = {
    W: { circle: 'bg-win-bg', text: 'text-win' },
    L: { circle: 'bg-loss-bg', text: 'text-loss' },
    D: { circle: 'bg-surface', text: 'text-text-secondary' },
    NC: { circle: 'bg-surface', text: 'text-text-secondary' },
} as const;

export type MethodKey = (typeof METHOD_SEGMENTS)[number]['key'];
