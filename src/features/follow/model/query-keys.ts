export const followKeys = {
    all: ['follow'] as const,
    user: (userId: string) => [...followKeys.all, userId] as const,
} as const;
