import { FlashList, type FlashListRef } from '@shopify/flash-list';
import type { RefObject } from 'react';
import { RefreshControl, View } from 'react-native';

import { useListEndReached } from '@/shared/hooks/use-list-end-reached';

import type { useExploreEvents } from '../model/hooks/use-explore-events';
import type { ExploreListItem } from '../types/explore-events.type';
import { ExploreEventRow } from './explore-event-row';
import { ExploreEventsEmpty } from './explore-events-empty';
import { ExploreEventsFooter } from './explore-events-footer';
import { WeekHeader } from './week-header';

interface ExploreEventsFeedProps {
    listRef: RefObject<FlashListRef<ExploreListItem> | null>;
    events: ReturnType<typeof useExploreEvents>;
}

export function ExploreEventsFeed({ listRef, events }: ExploreEventsFeedProps) {
    const endReached = useListEndReached(events);

    return (
        <FlashList
            ref={listRef}
            data={events.items}
            keyExtractor={item => item.key}
            getItemType={item => item.kind}
            renderItem={({ item }) => (
                <View className="px-4">
                    {item.kind === 'week' ? (
                        <WeekHeader label={item.label} />
                    ) : (
                        <ExploreEventRow event={item} />
                    )}
                </View>
            )}
            ListEmptyComponent={
                <ExploreEventsEmpty
                    errorMessage={events.errorMessage}
                    offline={events.offline}
                    onRetry={events.retry}
                />
            }
            ListFooterComponent={<ExploreEventsFooter loading={events.isFetchingNextPage} />}
            {...endReached}
            refreshControl={
                <RefreshControl
                    refreshing={events.refreshing}
                    onRefresh={events.onRefresh}
                    tintColorClassName="accent-primary"
                    colorsClassName="accent-primary"
                />
            }
        />
    );
}
