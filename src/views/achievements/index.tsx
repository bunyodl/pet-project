import { useRouter } from 'expo-router';
import { useState } from 'react';
import { RefreshControl, ScrollView, View } from 'react-native';

import { AchievementDetailSheet } from '@/widgets/achievement-detail-sheet';
import { AchievementGrid } from '@/widgets/achievement-grid';

import { routes } from '@/shared/config/routes';
import { usePullToRefresh } from '@/shared/hooks/use-pull-to-refresh';
import { FilterChips } from '@/shared/ui/filter-chips';
import { ScreenEnter } from '@/shared/ui/screen-enter';
import { ScreenHeader } from '@/shared/ui/screen-header';

import {
    type AchievementFilter,
    FILTER_OPTIONS,
} from './config/achievements-config';
import { filterEntries } from './lib/filter-entries';
import { summarizeEntries } from './lib/summarize-entries';
import { useAchievements } from './model/hooks/use-achievements';
import { AchievementsError } from './ui/achievements-error';
import { AchievementsSkeleton } from './ui/achievements-skeleton';
import { AchievementsSummary } from './ui/achievements-summary';

export function AchievementsView() {
    const router = useRouter();
    const achievements = useAchievements();
    const { refreshing, onRefresh } = usePullToRefresh(achievements.refetch);
    const [filter, setFilter] = useState<AchievementFilter>('all');
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const entries = achievements.data;
    const summary = entries === undefined ? null : summarizeEntries(entries);
    const selected = entries?.find(entry => entry.id === selectedId) ?? null;

    return (
        <ScreenEnter>
            <ScrollView
                contentContainerClassName="pb-8"
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={onRefresh}
                        tintColorClassName="accent-primary"
                        colorsClassName="accent-primary"
                    />
                }
            >
                <ScreenHeader
                    backLabel="My Predictions"
                    className="px-4"
                    onBack={() => router.navigate(routes.predictions)}
                />
                <AchievementsSummary summary={summary} onOpen={setSelectedId} />
                <View className="mt-4">
                    <FilterChips
                        options={FILTER_OPTIONS}
                        value={filter}
                        onValueChange={setFilter}
                    />
                </View>
                {achievements.isError ? (
                    <AchievementsError onRetry={achievements.refetch} />
                ) : null}
                {entries === undefined || summary === null ? (
                    achievements.isError ? null : (
                        <AchievementsSkeleton />
                    )
                ) : (
                    <AchievementGrid
                        entries={filterEntries(entries, filter)}
                        hiddenLeft={summary.hiddenLeft}
                        hiddenTotal={summary.hiddenTotal}
                        onSelect={setSelectedId}
                    />
                )}
            </ScrollView>
            <AchievementDetailSheet
                entry={selected}
                entries={entries ?? []}
                onClose={() => setSelectedId(null)}
            />
        </ScreenEnter>
    );
}
