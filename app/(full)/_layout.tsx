import { Stack } from 'expo-router';
import { useResolveClassNames } from 'uniwind';

import { GatedOffExit } from '@/app-shell/navigation/gated-off-exit';

import { FULL_GATES } from '@/shared/config/route-gates/full-gates';
import { renderGatedScreens } from '@/shared/config/route-gates/render-gated-screens';

export default function FullLayout() {
    const { backgroundColor } = useResolveClassNames('bg-background');

    return (
        <GatedOffExit gates={FULL_GATES}>
            <Stack
                screenOptions={({ route }) => ({
                    animation: 'none',
                    headerShown: false,
                    contentStyle: { backgroundColor },
                    gestureEnabled: route.name !== 'unlock',
                })}
            >
                {renderGatedScreens(FULL_GATES)}
            </Stack>
        </GatedOffExit>
    );
}
