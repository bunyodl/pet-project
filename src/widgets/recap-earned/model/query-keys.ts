export const recapEarnedKeys = {
    all: ['recap-earned'] as const,
    tonight: (eventSlug: string) =>
        [...recapEarnedKeys.all, 'tonight', eventSlug] as const,
} as const;
