import { RefreshControl, ScrollView, View } from 'react-native';

import { ScreenEnter } from '@/shared/ui/screen-enter';

import { useExploreCounts } from './model/hooks/use-explore-counts';
import { ExploreHeader } from './ui/explore-header';
import { ExploreTiles } from './ui/explore-tiles';
import { RecentViewsSection } from './ui/recent-views-section';
import { TrendingSection } from './ui/trending-section';
import { WeightClassSection } from './ui/weight-class-section';

export function ExplorePage() {
    const { fighterCount, organizationCount, refreshing, onRefresh } =
        useExploreCounts();

    return (
        <ScreenEnter>
            <ScrollView
                className="bg-background"
                keyboardShouldPersistTaps="handled"
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={onRefresh}
                        tintColorClassName="accent-primary"
                        colorsClassName="accent-primary"
                    />
                }
            >
                <ExploreHeader />
                <ExploreTiles
                    fighterCount={fighterCount}
                    organizationCount={organizationCount}
                />
                <RecentViewsSection />
                <WeightClassSection />
                <TrendingSection />
                <View className="h-8" />
            </ScrollView>
        </ScreenEnter>
    );
}
