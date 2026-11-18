import { Stack } from 'expo-router';
import { View } from 'react-native';
import { useResolveClassNames } from 'uniwind';

import { Header } from '@/widgets/header';
import { MobileStickyBottomNavBar } from '@/widgets/mobile-sticky-bottom-nav-bar';
import { NavigationProgress } from '@/widgets/navigation-progress';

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
                        headerShown: false,
                        contentStyle: { backgroundColor },
                    }}
                />
            </View>
            <MobileStickyBottomNavBar />
            <NavigationProgress />
        </View>
    );
}
