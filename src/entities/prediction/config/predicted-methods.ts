import type { ValueOf } from '@/shared/types/utility-types';

export const PREDICTED_METHODS = {
    KO_TKO: 'KO/TKO',
    SUBMISSION: 'Submission',
    DECISION: 'Decision',
    DISQUALIFICATION: 'Disqualification',
    DRAW: 'Draw',
    NO_CONTEST: 'No Contest',
} as const;

export type PredictedMethod = ValueOf<typeof PREDICTED_METHODS>;
