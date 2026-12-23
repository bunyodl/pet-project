import type { FlashListRef } from '@shopify/flash-list';
import { useRef, useState } from 'react';
import { View } from 'react-native';

import { FilterChips } from '@/shared/ui/filter-chips';

import { DISCIPLINE_FILTERS } from '../config/explore-events-config';
import { useExploreEvents } from '../model/hooks/use-explore-events';
import type { DisciplineFilter, ExploreListItem, ExploreMonth } from '../types/explore-events.type';
import { ExploreEventsFeed } from './explore-events-feed';
import { ExploreEventsSkeleton } from './explore-events-skeleton';
import { MonthStrip } from './month-strip';

export function ExploreEventsList() {
    const listRef = useRef<FlashListRef<ExploreListItem>>(null);
    const [discipline, setDiscipline] = useState<DisciplineFilter>('all');
    const [pickedMonth, setPickedMonth] = useState<string>();
    const events = useExploreEvents(discipline);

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
            <MonthStrip months={events.months} selectedKey={selectedKey} onSelect={selectMonth} />
            {events.isLoading ? (
                <ExploreEventsSkeleton />
            ) : (
                <ExploreEventsFeed listRef={listRef} events={events} />
            )}
        </View>
    );
}
