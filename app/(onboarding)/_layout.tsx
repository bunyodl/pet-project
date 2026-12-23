import { Stack } from 'expo-router';
import { useResolveClassNames } from 'uniwind';

import { ONBOARDING_EXIT_GATES, ONBOARDING_STEP_GATES } from '@/app-shell/config/onboarding-gates';
import { GatedOffExit } from '@/app-shell/navigation/gated-off-exit';

import { isFeatureEnabled } from '@/shared/config/feature-flags/is-feature-enabled';
import { renderGatedScreens } from '@/shared/config/route-gates/render-gated-screens';

export default function OnboardingLayout() {
    const { backgroundColor } = useResolveClassNames('bg-background');

    return (
        <GatedOffExit gates={ONBOARDING_EXIT_GATES}>
            <Stack
                screenOptions={{
                    animation: 'none',
                    headerShown: false,
                    contentStyle: { backgroundColor },
                }}
            >
                <Stack.Protected guard={isFeatureEnabled('onboarding')}>
                    {renderGatedScreens(ONBOARDING_STEP_GATES)}
                </Stack.Protected>
            </Stack>
        </GatedOffExit>
    );
}
