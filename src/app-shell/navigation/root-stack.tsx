import { Stack } from 'expo-router';

import { markStartup } from '@/shared/lib/perf/startup-marks';

export function RootStack() {
    markStartup('firstRouteRendered');
    return (
        <Stack screenOptions={{ animation: 'none', headerShown: false }}>
            <Stack.Screen name="(site)" />
            <Stack.Screen name="(auth)" />
            <Stack.Screen name="dev" />
            <Stack.Screen name="+not-found" />
        </Stack>
    );
}
