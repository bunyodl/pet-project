import { useRouter } from 'expo-router';
import { useState } from 'react';
import { RefreshControl, ScrollView } from 'react-native';

import { AchievementDetailSheet } from '@/widgets/achievement-detail-sheet';

import { routes } from '@/shared/config/routes';
import { usePullToRefresh } from '@/shared/hooks/use-pull-to-refresh';
import type { FocusTarget } from '@/shared/ui/overlay-layer';
import { ScreenEnter } from '@/shared/ui/screen-enter';
import { ScreenHeader } from '@/shared/ui/screen-header';

import { useAchievements } from './model/hooks/use-achievements';
import { AchievementsBody } from './ui/achievements-body';

export function AchievementsView() {
    const router = useRouter();
    const achievements = useAchievements();
    const { refreshing, onRefresh } = usePullToRefresh(achievements.refetch);
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const [opener, setOpener] = useState<FocusTarget>();
    const entries = achievements.data;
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
                <AchievementsBody
                    entries={entries}
                    isError={achievements.isError}
                    onRetry={achievements.refetch}
                    onSelect={(id, from) => {
                        setOpener(from);
                        setSelectedId(id);
                    }}
                />
            </ScrollView>
            <AchievementDetailSheet
                entry={selected}
                entries={entries ?? []}
                onClose={() => setSelectedId(null)}
                returnFocusRef={opener}
            />
        </ScreenEnter>
    );
}
