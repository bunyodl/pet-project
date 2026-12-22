export const offlineDataKeys = {
    all: ['offline-data'] as const,
    size: () => [...offlineDataKeys.all, 'size'] as const,
    keepPages: () => [...offlineDataKeys.all, 'keep-pages'] as const,
} as const;
