import { FlashList } from '@shopify/flash-list';
import { RefreshControl, View } from 'react-native';

import { useIsOnline } from '@/shared/hooks/use-is-online';
import { useListEndReached } from '@/shared/hooks/use-list-end-reached';
import { usePullToRefresh } from '@/shared/hooks/use-pull-to-refresh';
import { requireOnline } from '@/shared/lib/offline/require-online';
import { OfflineUpdatedCaption } from '@/shared/ui/offline-banner';
import { Spinner } from '@/shared/ui/spinner';

import type { useHubEvents } from '../model/hooks/use-hub-events';
import type { HubItem } from '../types/hub-list.type';
import { EventRow } from './event-row';
import { FeaturedCard } from './featured-card';
import { HubListEmpty } from './hub-list-empty';
import { MonthHeader } from './month-header';

type HubListProps = {
    feed: ReturnType<typeof useHubEvents>;
    items: HubItem[];
    mode: 'upcoming' | 'past';
    now: number;
};

function itemKey(item: HubItem) {
    if (item.kind === 'month') return `month-${item.label}`;
    return `${item.kind}-${item.event.id}`;
}

export function HubList({ feed, items, mode, now }: HubListProps) {
    const online = useIsOnline();
    const endReached = useListEndReached(feed);
    const { refreshing, onRefresh } = usePullToRefresh(feed.refetch);
    const retry = () => {
        if (requireOnline()) feed.refetch();
    };

    return (
        <FlashList
            data={items}
            keyExtractor={itemKey}
            getItemType={item => item.kind}
            renderItem={({ item }) => {
                if (item.kind === 'month') {
                    return <MonthHeader label={item.label} />;
                }
                if (item.kind === 'featured') {
                    return <FeaturedCard event={item.event} now={now} />;
                }
                return <EventRow event={item.event} mode={mode} />;
            }}
            ListEmptyComponent={
                <HubListEmpty
                    isLoading={feed.isLoading}
                    failed={feed.error !== null}
                    online={online}
                    onRetry={retry}
                />
            }
            ListFooterComponent={
                <View className="pb-6">
                    {feed.isFetchingNextPage ? (
                        <Spinner className="text-text-muted mt-4 size-6 self-center" />
                    ) : null}
                    {feed.updatedAt !== null && items.length > 0 ? (
                        <OfflineUpdatedCaption
                            updatedAt={feed.updatedAt}
                            className="pt-4"
                        />
                    ) : null}
                </View>
            }
            {...endReached}
            refreshControl={
                <RefreshControl
                    refreshing={refreshing}
                    onRefresh={onRefresh}
                    tintColorClassName="accent-primary"
                    colorsClassName="accent-primary"
                />
            }
            keyboardShouldPersistTaps="handled"
        />
    );
}
