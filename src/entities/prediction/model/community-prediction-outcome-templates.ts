import type { CommunityPredictionOutcomeOption } from './community-prediction-view';

export type CommunityPredictionOutcomeTemplate = Pick<
    CommunityPredictionOutcomeOption,
    'id' | 'fighter' | 'method'
>;

export const COMMUNITY_PREDICTION_OUTCOME_TEMPLATES: readonly CommunityPredictionOutcomeTemplate[] =
    [
        { id: 'fighter1-ko-tko', fighter: 'fighter1', method: 'KO/TKO' },
        {
            id: 'fighter1-submission',
            fighter: 'fighter1',
            method: 'Submission',
        },
        { id: 'fighter1-decision', fighter: 'fighter1', method: 'Decision' },
        {
            id: 'fighter1-disqualification',
            fighter: 'fighter1',
            method: 'Disqualification',
        },
        { id: 'fighter2-ko-tko', fighter: 'fighter2', method: 'KO/TKO' },
        {
            id: 'fighter2-submission',
            fighter: 'fighter2',
            method: 'Submission',
        },
        { id: 'fighter2-decision', fighter: 'fighter2', method: 'Decision' },
        {
            id: 'fighter2-disqualification',
            fighter: 'fighter2',
            method: 'Disqualification',
        },
    ] as const;
