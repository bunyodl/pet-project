import { RefreshControl, ScrollView } from 'react-native';

import { useNotificationsFeed } from '@/features/notifications-feed';

import { usePullToRefresh } from '@/shared/hooks/use-pull-to-refresh';
import { ScreenEnter } from '@/shared/ui/screen-enter';

import { NotificationsContent } from './notifications-content';
import { NotificationsHeader } from './notifications-header';

export function NotificationsView() {
    const feed = useNotificationsFeed();
    const { refreshing, onRefresh } = usePullToRefresh(feed.refetch);

    return (
        <ScreenEnter>
            <ScrollView
                className="bg-background"
                contentContainerClassName="px-4 pb-10"
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={onRefresh}
                        tintColorClassName="accent-primary"
                        colorsClassName="accent-primary"
                    />
                }
            >
                <NotificationsHeader onMarkAllRead={feed.markAllRead} />
                <NotificationsContent
                    status={feed.status}
                    groups={feed.groups}
                    onOpen={feed.open}
                    onRetry={() => void feed.refetch()}
                />
            </ScrollView>
        </ScreenEnter>
    );
}
