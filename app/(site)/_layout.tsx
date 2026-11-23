import { Stack, useSegments } from 'expo-router';
import { View } from 'react-native';
import { useResolveClassNames } from 'uniwind';

import { ProfilePageSkeleton } from '@/views/me';

import { Header } from '@/widgets/header';
import { NavigationProgress } from '@/widgets/navigation-progress';
import { TabBar } from '@/widgets/tab-bar';

import { SessionGate } from '@/entities/user';

import { OfflineBanner } from '@/shared/lib/offline/offline-banner';

export default function SiteLayout() {
    const { backgroundColor } = useResolveClassNames('bg-background');
    const segments: string[] = useSegments();
    const isPrivateRoute = segments[1] === 'me';

    return (
        <View className="bg-background flex-1">
            <Header />
            <OfflineBanner />
            <View className="flex-1">
                <SessionGate
                    required={isPrivateRoute}
                    fallback={<ProfilePageSkeleton />}
                >
                    <Stack
                        screenOptions={{
                            animation: 'none',
                            headerShown: false,
                            contentStyle: { backgroundColor },
                        }}
                    />
                </SessionGate>
            </View>
            <TabBar />
            <NavigationProgress />
        </View>
    );
}
