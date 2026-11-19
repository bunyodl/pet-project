/** How the community's top pick did against the published result, as graded by the API. */
export type CommunityAccuracy =
    | 'correct'
    | 'winner-correct-method-wrong'
    | 'incorrect'
    | 'split';
