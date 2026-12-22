import { FlashList } from '@shopify/flash-list';
import { useState } from 'react';
import { RefreshControl, View } from 'react-native';

import type { FollowGuard } from '@/features/follow';

import { useFeature } from '@/shared/hooks/use-feature';
import { useListEndReached } from '@/shared/hooks/use-list-end-reached';
import { FilterChips } from '@/shared/ui/filter-chips';

import { ALL_CLASSES } from '../config/explore-fighters-config';
import { useExploreFighters } from '../model/hooks/use-explore-fighters';
import { ExploreFighterRow } from './explore-fighter-row';
import { ExploreFightersEmpty } from './explore-fighters-empty';
import { ExploreFightersFooter } from './explore-fighters-footer';
import { ExploreFightersSkeleton } from './explore-fighters-skeleton';
import { ExploreFightersSummary } from './explore-fighters-summary';

export function ExploreFightersList({ guard }: { guard: FollowGuard }) {
    const [pickedClass, setPickedClass] = useState(ALL_CLASSES);
    const { enabled: followEnabled } = useFeature('follow');
    const fighters = useExploreFighters(pickedClass);
    const endReached = useListEndReached(fighters);

    return (
        <View className="flex-1">
            <View className="mt-3.5">
                <FilterChips
                    options={fighters.options}
                    value={fighters.weightClass}
                    onValueChange={setPickedClass}
                />
            </View>
            <ExploreFightersSummary
                summary={fighters.summary}
                sortable={followEnabled}
                mostFollowed={fighters.mostFollowed}
                onToggleSort={fighters.toggleMostFollowed}
            />
            {fighters.isLoading ? (
                <ExploreFightersSkeleton />
            ) : (
                <FlashList
                    data={fighters.items}
                    keyExtractor={item => item.slug}
                    renderItem={({ item }) => (
                        <View className="px-4">
                            <ExploreFighterRow fighter={item} guard={guard} />
                        </View>
                    )}
                    ListEmptyComponent={
                        <ExploreFightersEmpty
                            errorMessage={fighters.errorMessage}
                            filtering={fighters.filtering}
                            onRetry={fighters.refetch}
                        />
                    }
                    ListFooterComponent={
                        <ExploreFightersFooter
                            loading={fighters.isFetchingNextPage}
                        />
                    }
                    {...endReached}
                    refreshControl={
                        <RefreshControl
                            refreshing={fighters.refreshing}
                            onRefresh={fighters.onRefresh}
                            tintColorClassName="accent-primary"
                            colorsClassName="accent-primary"
                        />
                    }
                />
            )}
        </View>
    );
}
