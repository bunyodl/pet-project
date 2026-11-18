import { FlashList } from '@shopify/flash-list';
import { useQueryClient } from '@tanstack/react-query';
import type { ReactElement, ReactNode } from 'react';
import { View } from 'react-native';

import { eventQueryKeys, useGetEventsInfinite } from '@/entities/event';
import { regionQueryKeys } from '@/entities/region';

import { useListEndReached } from '@/shared/hooks/use-list-end-reached';
import { OFFLINE_ACTION_MESSAGE } from '@/shared/lib/offline/require-online';
import { usePullToRefresh } from '@/shared/lib/offline/use-pull-to-refresh';
import { Button } from '@/shared/ui/button';
import { Spinner } from '@/shared/ui/spinner';
import { Text } from '@/shared/ui/text';

import type { EventsHubMode } from '../model/use-events-hub-filters';
import { EventHubTableRowMobile } from './event-hub-table-row-mobile';
import { EventHubTableSkeletonRowMobile } from './event-hub-table-skeleton-row-mobile';

const SKELETON_ROWS = Array.from({ length: 10 }, (_, index) => index);

interface EventHubTableMobileProps {
    mode: EventsHubMode;
    regionId: string;
    searchQuery: string | null;
    /** Heading and filter controls, scrolled with the rows. */
    header: ReactElement;
}

export function EventHubTableMobile({
    mode,
    regionId,
    searchQuery,
    header,
}: EventHubTableMobileProps) {
    const queryClient = useQueryClient();
    const params = {
        status: mode === 'completed' ? 'finished' : 'scheduled',
        regionId: regionId !== 'all' ? Number(regionId) : undefined,
        fullName: searchQuery ?? undefined,
        dateAsc: mode === 'upcoming',
    } as const;

    const {
        events,
        isLoading: isInfiniteLoading,
        error,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,
    } = useGetEventsInfinite(params, {
        initialPageSize: 10,
        pageSize: 10,
        // Typed search text stays off the phone (R71).
        meta: searchQuery ? { persist: false } : undefined,
    });
    const isLoading = isInfiniteLoading && events.length === 0;
    const endReached = useListEndReached({
        hasNextPage,
        isFetchingNextPage,
        fetchNextPage,
    });

    const refetchEvents = () =>
        queryClient.refetchQueries({
            queryKey: eventQueryKeys.infiniteList(params),
        });
    const refetchRegions = () =>
        queryClient.refetchQueries({ queryKey: regionQueryKeys.list() });
    const { refreshing, onRefresh } = usePullToRefresh(
        refetchEvents,
        refetchRegions,
    );

    // Offline with nothing saved, the query waits paused: pending, yet not
    // loading and not failed. It must not read as "No results." (R54). Read
    // off the query: `useIsOnline` has no server snapshot and breaks the
    // static export.
    const isUnfetchedOffline =
        !isInfiniteLoading &&
        queryClient.getQueryState(eventQueryKeys.infiniteList(params))
            ?.status === 'pending';
    let errorMessage: string | null = null;
    if (error) {
        errorMessage = 'Something went wrong while fetching the events hub.';
    } else if (isUnfetchedOffline) {
        errorMessage = OFFLINE_ACTION_MESSAGE;
    }

    let emptyBody: ReactNode;
    if (isLoading) {
        emptyBody = SKELETON_ROWS.map(index => (
            <EventHubTableSkeletonRowMobile key={index} index={index} />
        ));
    } else if (errorMessage) {
        emptyBody = (
            <View className="items-center justify-center gap-6 px-6">
                <View>
                    <Text
                        role="heading"
                        aria-level={2}
                        className="text-center text-2xl font-semibold"
                    >
                        Unable to load events
                    </Text>
                    <Text className="text-muted-foreground mt-2 text-center">
                        {errorMessage}
                    </Text>
                </View>
                <Button onPress={refetchEvents}>Try again</Button>
            </View>
        );
    } else {
        emptyBody = (
            <View className="h-24 items-center justify-center">
                <Text className="text-sm">No results.</Text>
            </View>
        );
    }

    // FlashList takes no className; the wrapper paints the page background
    // over the navigator's grey.
    return (
        <View className="bg-background flex-1">
            <FlashList
                data={events}
                keyExtractor={event => String(event.id)}
                renderItem={({ item, index }) => (
                    <View className="px-4">
                        <EventHubTableRowMobile
                            event={item}
                            index={index}
                            mode={mode}
                        />
                    </View>
                )}
                ListHeaderComponent={header}
                ListEmptyComponent={<View className="px-4">{emptyBody}</View>}
                ListFooterComponent={
                    <View className="mb-20 flex-row justify-center py-4">
                        {isFetchingNextPage ? (
                            <Spinner className="text-muted-foreground size-6" />
                        ) : null}
                    </View>
                }
                {...endReached}
                refreshing={refreshing}
                onRefresh={onRefresh}
                keyboardShouldPersistTaps="handled"
                keyboardDismissMode="on-drag"
            />
        </View>
    );
}
