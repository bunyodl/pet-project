import { Stack } from 'expo-router';
import { useResolveClassNames } from 'uniwind';

import { GatedOffExit } from '@/app-shell/navigation/gated-off-exit';

import { isFeatureEnabled } from '@/shared/config/feature-flags/is-feature-enabled';
import { renderGatedScreens } from '@/shared/config/route-gates/render-gated-screens';
import type { ScreenGate } from '@/shared/config/route-gates/screen-gate';

const STEP_GATES: ScreenGate[] = [
    { flag: 'onboarding', screens: ['intro-1', 'intro-2', 'intro-3', 'welcome'] },
    { flag: 'personalize', screens: ['personalize'] },
    { flag: 'pushNotifications', screens: ['notif-prime'] },
];

const EXIT_GATES: ScreenGate[] = [
    { flag: 'onboarding', screens: STEP_GATES.flatMap(({ screens }) => screens) },
    ...STEP_GATES,
];

export default function OnboardingLayout() {
    const { backgroundColor } = useResolveClassNames('bg-background');

    return (
        <GatedOffExit gates={EXIT_GATES}>
            <Stack
                screenOptions={{
                    animation: 'none',
                    headerShown: false,
                    contentStyle: { backgroundColor },
                }}
            >
                <Stack.Protected guard={isFeatureEnabled('onboarding')}>
                    {renderGatedScreens(STEP_GATES)}
                </Stack.Protected>
            </Stack>
        </GatedOffExit>
    );
}
