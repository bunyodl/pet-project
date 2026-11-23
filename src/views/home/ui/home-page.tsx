import { useQueryClient } from '@tanstack/react-query';
import { RefreshControl, ScrollView } from 'react-native';

import { HomeFeaturedEvent } from '@/widgets/home-featured-event';
import { ScheduledEventsSection } from '@/widgets/scheduled-events-section';
import { GlobalUpcomingEventsSlider } from '@/widgets/upcoming-events-slider';

import { eventQueryKeys } from '@/entities/event';

import { usePullToRefresh } from '@/shared/hooks/use-pull-to-refresh';
import { SafeTop } from '@/shared/ui/safe-top';
import { ScreenEnter } from '@/shared/ui/screen-enter';

import { HomeHeader } from './home-header';
import { HomeSearch } from './home-search';

export function HomePage() {
    const queryClient = useQueryClient();
    const { refreshing, onRefresh } = usePullToRefresh(() =>
        queryClient.refetchQueries({ queryKey: eventQueryKeys.all }),
    );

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
                <HomeHeader />
                <HomeSearch />
                <HomeFeaturedEvent />
                <ScheduledEventsSection />
                <GlobalUpcomingEventsSlider />
            </ScrollView>
        </ScreenEnter>
    );
}
