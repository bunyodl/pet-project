export const rankingsKeys = {
    all: ['rankings'] as const,
    weightClass: (weightClass: string) => [...rankingsKeys.all, weightClass] as const,
} as const;
