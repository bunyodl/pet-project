export const notificationsFeedKeys = {
    all: ['notifications-feed'] as const,
    feed: (scope: string) =>
        [...notificationsFeedKeys.all, 'feed', scope] as const,
    readIds: (scope: string) =>
        [...notificationsFeedKeys.all, 'read', scope] as const,
    target: (type: 'event' | 'fighter') =>
        [...notificationsFeedKeys.all, 'target', type] as const,
} as const;
