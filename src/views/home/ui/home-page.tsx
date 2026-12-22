import { useQueryClient } from '@tanstack/react-query';
import { RefreshControl, ScrollView, View } from 'react-native';

import { AuthGateSheet, useAuthGate } from '@/widgets/auth-gate-sheet';
import { HomeFeaturedEvent } from '@/widgets/home-featured-event';
import { HomeFeaturedOrganizations } from '@/widgets/home-featured-organizations';
import { HomeFightingThisWeek } from '@/widgets/home-fighting-this-week';
import { HomeGuestPrompt } from '@/widgets/home-guest-prompt';
import { HomeQuickLinks } from '@/widgets/home-quick-links';
import { HomeRecentResults } from '@/widgets/home-recent-results';
import { HomeUpcomingEvents } from '@/widgets/home-upcoming-events';

import { eventQueryKeys } from '@/entities/event';
import { organizationQueryKeys } from '@/entities/organization';

import { usePullToRefresh } from '@/shared/hooks/use-pull-to-refresh';
import { SafeTop } from '@/shared/ui/safe-top';
import { ScreenEnter } from '@/shared/ui/screen-enter';

import { HomeHeader } from './home-header';
import { HomeSearch } from './home-search';

const BOTTOM_SPACE = 'h-8';

export function HomePage() {
    const queryClient = useQueryClient();
    const gate = useAuthGate();
    const { refreshing, onRefresh } = usePullToRefresh(
        () => queryClient.refetchQueries({ queryKey: eventQueryKeys.all }),
        () =>
            queryClient.refetchQueries({
                queryKey: organizationQueryKeys.all,
                type: 'active',
            }),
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
                <HomeFeaturedEvent
                    guardPredict={action =>
                        gate.guard({ kind: 'predict' }, action)
                    }
                />
                <HomeQuickLinks />
                <HomeUpcomingEvents />
                <HomeRecentResults />
                <HomeFightingThisWeek />
                <HomeFeaturedOrganizations />
                <HomeGuestPrompt />
                <View className={BOTTOM_SPACE} />
            </ScrollView>
            <AuthGateSheet {...gate.sheetProps} />
        </ScreenEnter>
    );
}
