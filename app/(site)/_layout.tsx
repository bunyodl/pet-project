import { Stack } from 'expo-router';
import { View } from 'react-native';
import { useResolveClassNames } from 'uniwind';

import { SiteSessionGate } from '@/app-shell/navigation/site-session-gate';

import { NavigationProgress } from '@/widgets/navigation-progress';
import { TabBar } from '@/widgets/tab-bar';

import { renderGatedScreens } from '@/shared/config/route-gates/render-gated-screens';
import { SITE_GATES } from '@/shared/config/route-gates/site-gates';
import { OfflineBanner } from '@/shared/ui/offline-banner';

export const unstable_settings = { anchor: 'index' };

export default function SiteLayout() {
    const { backgroundColor } = useResolveClassNames('bg-background');

    return (
        <View className="bg-background flex-1">
            <OfflineBanner />
            <View className="flex-1">
                <SiteSessionGate>
                    <Stack
                        screenOptions={{
                            animation: 'none',
                            headerShown: false,
                            contentStyle: { backgroundColor },
                        }}
                    >
                        {renderGatedScreens(SITE_GATES)}
                    </Stack>
                </SiteSessionGate>
            </View>
            <TabBar />
            <NavigationProgress />
        </View>
    );
}
