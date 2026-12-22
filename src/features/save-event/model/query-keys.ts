export const savedEventsKeys = {
    all: ['saved-events'] as const,
    scope: (scope: string) => [...savedEventsKeys.all, scope] as const,
} as const;
