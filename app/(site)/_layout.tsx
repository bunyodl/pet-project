import { Stack } from 'expo-router';
import { View } from 'react-native';

import { Header } from '@/widgets/header';
import { MobileStickyBottomNavBar } from '@/widgets/mobile-sticky-bottom-nav-bar';

export default function SiteLayout() {
    return (
        <View className="bg-background flex-1">
            <Header />
            <View className="flex-1">
                <Stack screenOptions={{ headerShown: false }} />
            </View>
            <MobileStickyBottomNavBar />
        </View>
    );
}
