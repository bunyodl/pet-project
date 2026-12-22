import { useQuery } from '@tanstack/react-query';

import { getNotificationsFeed } from '@/shared/api/mock/notifications-feed/get-notifications-feed';
import type { FeedNotification } from '@/shared/api/mock/notifications-feed/notifications-feed';
import { useFeature } from '@/shared/hooks/use-feature';
import { useGetCurrentUser } from '@/shared/hooks/use-get-current-user';

import { applyReadState } from '../../lib/apply-read-state';
import { notificationsFeedKeys } from '../query-keys';
import { useReadIds } from './use-read-ids';

const NO_NOTIFICATIONS: FeedNotification[] = [];

export function useFeedItems() {
    const { enabled } = useFeature('notificationsFeed');
    const { data: user } = useGetCurrentUser();
    const scope = enabled ? (user?.id ?? null) : null;
    const query = useQuery({
        queryKey: notificationsFeedKeys.feed(scope ?? ''),
        queryFn: getNotificationsFeed,
        enabled: scope !== null,
        networkMode: 'always',
        meta: { persist: false },
    });
    const { readIds, markRead } = useReadIds(scope);

    return {
        items: applyReadState(query.data ?? NO_NOTIFICATIONS, readIds),
        query,
        markRead,
    };
}
