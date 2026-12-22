import { Stack, useSegments } from 'expo-router';
import { View } from 'react-native';
import { useResolveClassNames } from 'uniwind';

import { NavigationProgress } from '@/widgets/navigation-progress';
import { TabBar } from '@/widgets/tab-bar';

import { SessionGate } from '@/entities/user';

import { renderGatedScreens } from '@/shared/config/route-gates/render-gated-screens';
import { SITE_GATES } from '@/shared/config/route-gates/site-gates';
import { OfflineBanner } from '@/shared/ui/offline-banner';
import { Spinner } from '@/shared/ui/spinner';

const PRIVATE_SEGMENTS = ['me'];

export default function SiteLayout() {
    const { backgroundColor } = useResolveClassNames('bg-background');
    const segments: string[] = useSegments();
    const [, area = '', page] = segments;
    const isPrivateRoute = PRIVATE_SEGMENTS.includes(area) && Boolean(page);

    return (
        <View className="bg-background flex-1">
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
                        {renderGatedScreens(SITE_GATES)}
                    </Stack>
                </SessionGate>
            </View>
            <TabBar />
            <NavigationProgress />
        </View>
    );
}
