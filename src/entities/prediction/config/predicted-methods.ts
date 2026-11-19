import type { ValueOf } from '@/shared/types/utility-types';

export const PREDICTED_METHODS = {
    KO_TKO: 'KO/TKO',
    SUBMISSION: 'Submission',
    DECISION: 'Decision',
    DISQUALIFICATION: 'Disqualification',
    DRAW: 'Draw',
    NO_CONTEST: 'No Contest',
} as const;

/** Draw and No Contest stay for old picks and community outcomes: nobody can pick them now. */
export type PredictedMethod = ValueOf<typeof PREDICTED_METHODS>;
