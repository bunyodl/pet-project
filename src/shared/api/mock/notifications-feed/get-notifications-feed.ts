import type { FeedNotification } from '@/shared/api/mock/notifications-feed/notifications-feed';
import { seedNotifications } from '@/shared/api/mock/notifications-feed/notifications-feed-data';
import { withLatency } from '@/shared/api/mock/with-latency';
import { getFeatureSource } from '@/shared/config/feature-flags/get-feature-source';

export function getNotificationsFeed(): Promise<FeedNotification[]> {
    if (getFeatureSource('notificationsFeed') === 'mock') {
        return withLatency(seedNotifications(Date.now()));
    }
    return Promise.reject(new Error('The notifications feed has no API yet.'));
}
