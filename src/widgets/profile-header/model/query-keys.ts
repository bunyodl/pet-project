export const profileHeaderKeys = {
    all: ['profile-header'] as const,
    attended: () => [...profileHeaderKeys.all, 'attended'] as const,
} as const;
