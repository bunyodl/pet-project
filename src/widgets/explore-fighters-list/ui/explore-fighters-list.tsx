import { useState } from 'react';
import { View } from 'react-native';

import type { FollowGuard } from '@/features/follow';

import { useFeature } from '@/shared/hooks/use-feature';
import { FilterChips } from '@/shared/ui/filter-chips';

import { ALL_CLASSES } from '../config/explore-fighters-config';
import { useExploreFighters } from '../model/hooks/use-explore-fighters';
import { ExploreFightersFeed } from './explore-fighters-feed';
import { ExploreFightersSkeleton } from './explore-fighters-skeleton';
import { ExploreFightersSummary } from './explore-fighters-summary';

export function ExploreFightersList({ guard }: { guard: FollowGuard }) {
    const [pickedClass, setPickedClass] = useState(ALL_CLASSES);
    const { enabled: followEnabled } = useFeature('follow');
    const fighters = useExploreFighters(pickedClass);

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
                <ExploreFightersFeed fighters={fighters} guard={guard} />
            )}
        </View>
    );
}
