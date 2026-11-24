export const profileExtrasKeys = {
    all: ['profile-extras'] as const,
    user: (userId: string) => [...profileExtrasKeys.all, userId] as const,
} as const;
