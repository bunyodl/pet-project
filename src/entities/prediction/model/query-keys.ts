export const predictionQueryKeys = {
    all: ['prediction'] as const,
    profiles: () => [...predictionQueryKeys.all, 'profile'] as const,
    profile: () => [...predictionQueryKeys.profiles(), 'me'] as const,
} as const;
