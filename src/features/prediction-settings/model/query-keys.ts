export const predictionSettingsKeys = {
    all: ['prediction-settings'] as const,
    scope: (scope: string) => [...predictionSettingsKeys.all, scope] as const,
} as const;
