import { Stack } from 'expo-router';
import { View } from 'react-native';
import { useResolveClassNames } from 'uniwind';

import { Header } from '@/widgets/header';
import { NavigationProgress } from '@/widgets/navigation-progress';
import { TabBar } from '@/widgets/tab-bar';

import { isFeatureEnabled } from '@/shared/config/feature-flags/is-feature-enabled';
import { OfflineBanner } from '@/shared/lib/offline/offline-banner';

export default function SiteLayout() {
    const { backgroundColor } = useResolveClassNames('bg-background');

    return (
        <View className="bg-background flex-1">
            <Header />
            <OfflineBanner />
            <View className="flex-1">
                <Stack
                    screenOptions={{
                        animation: 'none',
                        headerShown: false,
                        contentStyle: { backgroundColor },
                    }}
                >
                    <Stack.Protected
                        guard={isFeatureEnabled('events')}
                        redirectTo="/"
                    >
                        <Stack.Screen name="events-hub" />
                    </Stack.Protected>
                    <Stack.Protected
                        guard={isFeatureEnabled('eventDetails')}
                        redirectTo="/"
                    >
                        <Stack.Screen name="events/[eventSlug]" />
                    </Stack.Protected>
                    <Stack.Protected
                        guard={isFeatureEnabled('fighters')}
                        redirectTo="/"
                    >
                        <Stack.Screen name="fighters/[fighterSlug]" />
                    </Stack.Protected>
                    <Stack.Protected
                        guard={isFeatureEnabled('organizations')}
                        redirectTo="/"
                    >
                        <Stack.Screen name="organizations/[organizationSlug]" />
                    </Stack.Protected>
                    <Stack.Protected
                        guard={isFeatureEnabled('explore')}
                        redirectTo="/"
                    >
                        <Stack.Screen name="explore" />
                    </Stack.Protected>
                    <Stack.Protected
                        guard={isFeatureEnabled('profile')}
                        redirectTo="/"
                    >
                        <Stack.Screen name="me/index" />
                    </Stack.Protected>
                    <Stack.Protected
                        guard={isFeatureEnabled('profileSettings')}
                        redirectTo="/"
                    >
                        <Stack.Screen name="me/settings" />
                    </Stack.Protected>
                </Stack>
            </View>
            <TabBar />
            <NavigationProgress />
        </View>
    );
}
