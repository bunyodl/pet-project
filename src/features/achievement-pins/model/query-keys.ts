export const achievementPinsKeys = {
    all: ['achievement-pins'] as const,
    scope: (scope: string) => [...achievementPinsKeys.all, scope] as const,
} as const;
