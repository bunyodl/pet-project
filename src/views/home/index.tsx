import { useQueryClient } from '@tanstack/react-query';
import { RefreshControl, ScrollView } from 'react-native';

import { Hero } from '@/widgets/home-hero';
import { HomeIntro } from '@/widgets/home-intro';
import { ScheduledEventsSection } from '@/widgets/scheduled-events-section';
import { GlobalUpcomingEventsSlider } from '@/widgets/upcoming-events-slider';

import { Services } from '@/features/view-services';

import { eventQueryKeys } from '@/entities/event';

import { usePullToRefresh } from '@/shared/hooks/use-pull-to-refresh';
import { SafeTop } from '@/shared/ui/safe-top';
import { ScreenEnter } from '@/shared/ui/screen-enter';

export function HomePage() {
    const queryClient = useQueryClient();
    // Shared by the fight-week section and "Coming up next". Search
    // queries are left alone.
    const refetchHomeEvents = () =>
        queryClient.refetchQueries({
            queryKey: eventQueryKeys.infiniteList({
                status: 'scheduled',
                featured: true,
                dateAsc: true,
            }),
        });
    const { refreshing, onRefresh } = usePullToRefresh(refetchHomeEvents);

    return (
        <ScreenEnter>
            <ScrollView
                keyboardShouldPersistTaps="handled"
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={onRefresh}
                    />
                }
            >
                <SafeTop variant="large-title" />
                <Hero />
                <ScheduledEventsSection />
                <GlobalUpcomingEventsSlider />
                <HomeIntro />
                <Services />
            </ScrollView>
        </ScreenEnter>
    );
}
