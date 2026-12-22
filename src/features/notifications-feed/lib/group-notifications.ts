import type { FeedNotification } from '@/shared/api/mock/notifications-feed/notifications-feed';

import type { FeedGroup, FeedRowItem } from '../types/feed-group.type';
import {
    formatNotificationTime,
    isSameLocalDay,
} from './format-notification-time';

export function groupNotifications(
    notifications: FeedNotification[],
    now: number,
): FeedGroup[] {
    const today: FeedRowItem[] = [];
    const earlier: FeedRowItem[] = [];

    for (const notification of notifications) {
        const created = new Date(notification.createdAt);
        const row = {
            ...notification,
            timeLabel: formatNotificationTime(notification.createdAt, now),
        };
        (isSameLocalDay(created, new Date(now)) ? today : earlier).push(row);
    }

    const groups: FeedGroup[] = [
        { name: 'Today', items: today },
        { name: 'Earlier', items: earlier },
    ];
    return groups.filter(group => group.items.length > 0);
}
