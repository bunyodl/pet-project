import { Redirect } from 'expo-router';
import { useState } from 'react';

import { useLaunchPlan } from '@/views/launch/model/hooks/use-launch-plan';
import { LaunchOverlay } from '@/views/launch/ui/launch-overlay';

import { useMarkIntroSeenOnExit } from '@/shared/lib/first-run/use-mark-intro-seen-on-exit';

export function LaunchHost() {
    const plan = useLaunchPlan();
    const [finished, setFinished] = useState(false);
    useMarkIntroSeenOnExit();

    if (finished || plan === 'off' || plan === 'deep-link') return null;

    return (
        <>
            {plan === 'intro' ? <Redirect href="/intro-1" /> : null}
            <LaunchOverlay onDone={() => setFinished(true)} />
        </>
    );
}
