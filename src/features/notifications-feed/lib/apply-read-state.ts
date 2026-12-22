import type { FeedNotification } from '@/shared/api/mock/notifications-feed/notifications-feed';

export function applyReadState(
    notifications: FeedNotification[],
    readIds: string[],
): FeedNotification[] {
    const read = new Set(readIds);
    return notifications.map(notification => ({
        ...notification,
        unread: notification.unread && !read.has(notification.id),
    }));
}
