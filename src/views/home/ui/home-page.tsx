import { useQueryClient } from '@tanstack/react-query';
import { RefreshControl, ScrollView, View } from 'react-native';

import {
    HomeFeaturedEvent,
    useFeaturedListLoading,
    useFeaturedListOffline,
} from '@/widgets/home-featured-event';
import { HomeFeaturedOrganizations } from '@/widgets/home-featured-organizations';
import { HomeFightingThisWeek } from '@/widgets/home-fighting-this-week';
import { HomeGuestPrompt } from '@/widgets/home-guest-prompt';
import { HomeQuickLinks } from '@/widgets/home-quick-links';
import { HomeRecentResults } from '@/widgets/home-recent-results';
import { HomeUpcomingEvents } from '@/widgets/home-upcoming-events';
import { OfflineScreen } from '@/widgets/offline-screen';

import { WrappedHomeCard } from '@/features/wrapped';

import { eventQueryKeys } from '@/entities/event';
import { organizationQueryKeys } from '@/entities/organization';

import { FeatureGate } from '@/shared/config/feature-flags/feature-gate';
import { usePullToRefresh } from '@/shared/hooks/use-pull-to-refresh';
import { SafeTop } from '@/shared/ui/safe-top';
import { ScreenEnter } from '@/shared/ui/screen-enter';

import { HomeHeader } from './home-header';
import { HomeSearch } from './home-search';
import { HomeSkeleton } from './home-skeleton';

const BOTTOM_SPACE = 'h-8';

export function HomePage() {
    const queryClient = useQueryClient();
    const { refreshing, onRefresh } = usePullToRefresh(
        () => queryClient.refetchQueries({ queryKey: eventQueryKeys.all, type: 'active' }),
        () =>
            queryClient.refetchQueries({
                queryKey: organizationQueryKeys.all,
                type: 'active',
            }),
    );
    const firstLoad = useFeaturedListLoading();
    const offline = useFeaturedListOffline();

    if (firstLoad) {
        return <HomeSkeleton />;
    }
    if (offline) {
        return <OfflineScreen onRetry={onRefresh} />;
    }

    return (
        <ScreenEnter>
            <ScrollView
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
                <SafeTop variant="large-title" />
                <HomeHeader />
                <HomeSearch />
                <FeatureGate name="wrapped">
                    <WrappedHomeCard />
                </FeatureGate>
                <HomeFeaturedEvent />
                <HomeQuickLinks />
                <HomeUpcomingEvents />
                <HomeRecentResults />
                <HomeFightingThisWeek />
                <HomeFeaturedOrganizations />
                <HomeGuestPrompt />
                <View className={BOTTOM_SPACE} />
            </ScrollView>
        </ScreenEnter>
    );
}
