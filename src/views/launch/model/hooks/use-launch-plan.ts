import { useQuery } from '@tanstack/react-query';
import * as Linking from 'expo-linking';

import {
    type LaunchPlan,
    resolveLaunchPlan,
} from '@/views/launch/lib/resolve-launch-plan';

import { isFeatureEnabled } from '@/shared/config/feature-flags/is-feature-enabled';
import { useIntroSeen } from '@/shared/lib/first-run/use-intro-seen';

/** `null` until the link the app opened with and the intro flag are read. */
export function useLaunchPlan(): LaunchPlan | null {
    const initialUrl = useQuery({
        queryKey: ['launch', 'initial-url'],
        queryFn: () => Linking.getInitialURL(),
        staleTime: Number.POSITIVE_INFINITY,
        retry: false,
        meta: { persist: false },
    });
    const introSeen = useIntroSeen();

    const onboardingEnabled = isFeatureEnabled('onboarding');

    if (!onboardingEnabled) return 'off';
    if (initialUrl.data === undefined || introSeen.data === undefined) {
        return null;
    }
    return resolveLaunchPlan({
        onboardingEnabled,
        initialUrl: initialUrl.data,
        introSeen: introSeen.data,
    });
}
