import { Stack } from 'expo-router';
import { useResolveClassNames } from 'uniwind';

import { FULL_GATES } from '@/shared/config/route-gates/full-gates';
import { renderGatedScreens } from '@/shared/config/route-gates/render-gated-screens';

export default function FullLayout() {
    const { backgroundColor } = useResolveClassNames('bg-background');

    return (
        <Stack
            screenOptions={{
                animation: 'none',
                headerShown: false,
                contentStyle: { backgroundColor },
            }}
        >
            {renderGatedScreens(FULL_GATES)}
        </Stack>
    );
}
