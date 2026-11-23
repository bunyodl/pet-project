import { Stack, useSegments } from 'expo-router';
import { View } from 'react-native';
import { useResolveClassNames } from 'uniwind';

import { Header } from '@/widgets/header';
import { NavigationProgress } from '@/widgets/navigation-progress';
import { TabBar } from '@/widgets/tab-bar';

import { SessionGate } from '@/entities/user';

import { isFeatureEnabled } from '@/shared/config/feature-flags/is-feature-enabled';
import { OfflineBanner } from '@/shared/lib/offline/offline-banner';
import { Spinner } from '@/shared/ui/spinner';

const PRIVATE_SEGMENTS = ['me'];

export default function SiteLayout() {
    const { backgroundColor } = useResolveClassNames('bg-background');
    const segments: string[] = useSegments();
    const isPrivateRoute = PRIVATE_SEGMENTS.includes(segments[1] ?? '');

    return (
        <View className="bg-background flex-1">
            <Header />
            <OfflineBanner />
            <View className="flex-1">
                <SessionGate
                    required={isPrivateRoute}
                    fallback={
                        <View className="flex-1 items-center justify-center">
                            <Spinner />
                        </View>
                    }
                >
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
                </SessionGate>
            </View>
            <TabBar />
            <NavigationProgress />
        </View>
    );
}
