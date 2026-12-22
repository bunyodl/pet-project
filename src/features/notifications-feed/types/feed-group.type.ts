import type { FeedNotification } from '@/shared/api/mock/notifications-feed/notifications-feed';

export type FeedRowItem = FeedNotification & { timeLabel: string };

export type FeedGroup = {
    name: 'Today' | 'Earlier';
    items: FeedRowItem[];
};
