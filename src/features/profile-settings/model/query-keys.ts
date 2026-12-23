export const profileExtrasKeys = {
    all: ['profile-extras'] as const,
    user: (userId: string) => [...profileExtrasKeys.all, userId] as const,
} as const;

export const usernameAvailabilityKeys = {
    all: ['username-available'] as const,
    name: (username: string) => [...usernameAvailabilityKeys.all, username] as const,
} as const;
