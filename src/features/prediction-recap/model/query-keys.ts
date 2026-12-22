export const predictionRecapKeys = {
    all: ['prediction-recap'] as const,
    lastSeenLevel: (scope: string) =>
        [...predictionRecapKeys.all, 'last-seen-level', scope] as const,
} as const;
