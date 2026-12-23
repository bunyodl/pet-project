export type FeedNotificationKind = 'event' | 'fighter' | 'win' | 'warn';

export interface FeedNotificationTarget {
    type: 'event' | 'fighter';
    slug: string | null;
}

export interface FeedNotification {
    id: string;
    kind: FeedNotificationKind;
    badge: string;
    text: string;
    createdAt: string;
    unread: boolean;
    target: FeedNotificationTarget;
}
