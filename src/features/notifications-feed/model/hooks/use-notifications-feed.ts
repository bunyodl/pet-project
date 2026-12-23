import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'expo-router';

import { useNow } from '@/shared/hooks/use-now';

import { groupNotifications } from '../../lib/group-notifications';
import type { FeedRowItem } from '../../types/feed-group.type';
import { resolveTargetHref } from '../resolve-target-href';
import { useFeedItems } from './use-feed-items';

const TIME_LABEL_STEP_MS = 60_000;

function feedStatus(hasData: boolean, isError: boolean): 'ready' | 'error' | 'loading' {
    if (hasData) {
        return 'ready';
    }
    return isError ? 'error' : 'loading';
}

export function useNotificationsFeed() {
    const router = useRouter();
    const queryClient = useQueryClient();
    const now = useNow(TIME_LABEL_STEP_MS);
    const { items, query, markRead } = useFeedItems();
    const hasData = query.data !== undefined;

    async function open(item: FeedRowItem) {
        void markRead([item.id]);
        router.push(await resolveTargetHref(queryClient, item.target));
    }

    return {
        groups: groupNotifications(items, now),
        status: feedStatus(hasData, query.isError),
        hasUnread: items.some(item => item.unread),
        open,
        markAllRead: () => markRead(items.map(item => item.id)),
        refetch: query.refetch,
    } as const;
}
