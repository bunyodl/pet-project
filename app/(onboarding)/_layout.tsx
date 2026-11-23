import { Stack } from 'expo-router';
import { useResolveClassNames } from 'uniwind';

import { isFeatureEnabled } from '@/shared/config/feature-flags/is-feature-enabled';

export default function OnboardingLayout() {
    const { backgroundColor } = useResolveClassNames('bg-background');

    return (
        <Stack
            screenOptions={{
                animation: 'none',
                headerShown: false,
                contentStyle: { backgroundColor },
            }}
        >
            <Stack.Protected
                guard={isFeatureEnabled('onboarding')}
                redirectTo="/"
            >
                <Stack.Screen name="intro-1" />
                <Stack.Screen name="intro-2" />
                <Stack.Screen name="intro-3" />
                <Stack.Screen name="welcome" />
            </Stack.Protected>
        </Stack>
    );
}
