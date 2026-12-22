import { FlashList, type FlashListRef } from '@shopify/flash-list';
import { useRef, useState } from 'react';
import { RefreshControl, View } from 'react-native';

import { useListEndReached } from '@/shared/hooks/use-list-end-reached';
import { FilterChips } from '@/shared/ui/filter-chips';

import { DISCIPLINE_FILTERS } from '../config/explore-events-config';
import { useExploreEvents } from '../model/hooks/use-explore-events';
import type {
    DisciplineFilter,
    ExploreListItem,
    ExploreMonth,
} from '../types/explore-events.type';
import { ExploreEventRow } from './explore-event-row';
import { ExploreEventsEmpty } from './explore-events-empty';
import { ExploreEventsFooter } from './explore-events-footer';
import { ExploreEventsSkeleton } from './explore-events-skeleton';
import { MonthStrip } from './month-strip';
import { WeekHeader } from './week-header';

export function ExploreEventsList() {
    const listRef = useRef<FlashListRef<ExploreListItem>>(null);
    const [discipline, setDiscipline] = useState<DisciplineFilter>('all');
    const [pickedMonth, setPickedMonth] = useState<string>();
    const events = useExploreEvents(discipline);
    const endReached = useListEndReached(events);

    const selectedKey = events.months.some(month => month.key === pickedMonth)
        ? pickedMonth
        : events.months[0]?.key;

    const selectMonth = (month: ExploreMonth) => {
        setPickedMonth(month.key);
        listRef.current?.scrollToIndex({
            index: month.itemIndex,
            animated: true,
        });
    };

    return (
        <View className="flex-1">
            <View className="mt-3.5">
                <FilterChips
                    options={DISCIPLINE_FILTERS}
                    value={discipline}
                    onValueChange={setDiscipline}
                />
            </View>
            <MonthStrip
                months={events.months}
                selectedKey={selectedKey}
                onSelect={selectMonth}
            />
            {events.isLoading ? (
                <ExploreEventsSkeleton />
            ) : (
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
                            onRetry={events.refetch}
                        />
                    }
                    ListFooterComponent={
                        <ExploreEventsFooter
                            loading={events.isFetchingNextPage}
                        />
                    }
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
            )}
        </View>
    );
}
