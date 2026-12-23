import { RefreshControl, ScrollView, View } from 'react-native';

import { useIsOnline } from '@/shared/hooks/use-is-online';
import { usePullToRefresh } from '@/shared/hooks/use-pull-to-refresh';
import { requireOnline } from '@/shared/lib/offline/require-online';
import { Text } from '@/shared/ui/text';

import { useLiveBout } from '../model/hooks/use-live-bout';
import { useScheduledEvents } from '../model/hooks/use-scheduled-events';
import type { HubFilters } from '../types/hub-list.type';
import { HubListEmpty } from './hub-list-empty';
import { LiveCard } from './live-card';
import { LiveCompactRow } from './live-compact-row';
import { LiveEmpty } from './live-empty';

export function LivePanel({ filters }: { filters: HubFilters }) {
    const online = useIsOnline();
    const feed = useScheduledEvents(filters);
    const { data: bout } = useLiveBout();
    const { refreshing, onRefresh } = usePullToRefresh(feed.refetch);
    const [first, ...others] = feed.liveEvents;
    const failed = feed.error !== null;
    const unavailable = feed.events.length === 0 && (feed.isLoading || !online || failed);
    const retry = () => {
        if (requireOnline()) {
            feed.refetch();
        }
    };

    let content = <LiveEmpty next={feed.upcomingEvents[0]} />;
    if (unavailable) {
        content = (
            <HubListEmpty
                isLoading={feed.isLoading}
                failed={failed}
                online={online}
                onRetry={retry}
            />
        );
    } else if (first) {
        content = (
            <View className="gap-3 px-4 pt-7">
                <Text
                    role="heading"
                    className="text-label-caps text-text-muted font-semibold uppercase"
                >
                    Today
                </Text>
                <LiveCard event={first} bout={bout} />
                {others.map(event => (
                    <LiveCompactRow key={event.id} event={event} />
                ))}
            </View>
        );
    }

    return (
        <ScrollView
            contentContainerClassName="pb-6"
            refreshControl={
                <RefreshControl
                    refreshing={refreshing}
                    onRefresh={onRefresh}
                    tintColorClassName="accent-primary"
                    colorsClassName="accent-primary"
                />
            }
        >
            {content}
        </ScrollView>
    );
}
