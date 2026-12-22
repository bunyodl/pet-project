const SUBMISSION_FILL = 'bg-[oklch(0.7323_0.1231_263.6)]';
const LOSS_FILL = 'bg-[oklch(0.6471_0.1569_20)]';

export const RECORD_NUMBER =
    'font-display text-[40px] leading-none tracking-[-1px]';

export const METHOD_SEGMENTS = [
    { key: 'koTko', label: 'KO/TKO', fill: 'bg-primary' },
    { key: 'submissions', label: 'Submission', fill: SUBMISSION_FILL },
    { key: 'decisions', label: 'Decision', fill: 'bg-primary-tint-border' },
] as const;

export const LOSS_SEGMENT = { label: 'Losses', fill: LOSS_FILL } as const;

export type MethodKey = (typeof METHOD_SEGMENTS)[number]['key'];
