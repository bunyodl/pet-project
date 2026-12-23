export const WRAPPED_STAT_COPY = {
    picks: 'picks',
    right: 'right',
    picksRight: 'picks right',
    streak: 'best streak',
    predictors: 'of predictors',
    rounds: 'rounds scored',
    percent: (value: number) => `${value}%`,
    top: (percent: number) => `Top ${percent}%`,
};

export const WRAPPED_SUMMARY_SIZES = { logoHeight: 26, medal: 34 } as const;
