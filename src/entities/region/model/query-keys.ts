export const regionQueryKeys = {
    all: ['region'] as const,
    lists: () => [...regionQueryKeys.all, 'list'] as const,
    list: () => regionQueryKeys.lists(),
} as const;
