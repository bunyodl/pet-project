import { Stack } from 'expo-router';
import { useResolveClassNames } from 'uniwind';

import { isFeatureEnabled } from '@/shared/config/feature-flags/is-feature-enabled';
import { routes } from '@/shared/config/routes';

export default function OnboardingLayout() {
    const { backgroundColor } = useResolveClassNames('bg-background');
    const onboarding = isFeatureEnabled('onboarding');

    return (
        <Stack
            screenOptions={{
                animation: 'none',
                headerShown: false,
                contentStyle: { backgroundColor },
            }}
        >
            <Stack.Protected guard={onboarding} redirectTo={routes.home}>
                <Stack.Screen name="intro-1" />
                <Stack.Screen name="intro-2" />
                <Stack.Screen name="intro-3" />
                <Stack.Screen name="welcome" />
            </Stack.Protected>
            <Stack.Protected
                guard={onboarding && isFeatureEnabled('personalize')}
                redirectTo={routes.home}
            >
                <Stack.Screen name="personalize" />
            </Stack.Protected>
            <Stack.Protected
                guard={onboarding && isFeatureEnabled('pushNotifications')}
                redirectTo={routes.home}
            >
                <Stack.Screen name="notif-prime" />
            </Stack.Protected>
        </Stack>
    );
}
