import { Stack, useSegments } from 'expo-router';
import { View } from 'react-native';
import { useResolveClassNames } from 'uniwind';

import { Header } from '@/widgets/header';
import { NavigationProgress } from '@/widgets/navigation-progress';
import { TabBar } from '@/widgets/tab-bar';

import { SessionGate } from '@/entities/user';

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
                    />
                </SessionGate>
            </View>
            <TabBar />
            <NavigationProgress />
        </View>
    );
}
