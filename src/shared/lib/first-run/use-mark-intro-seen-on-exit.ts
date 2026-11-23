import { useSegments } from 'expo-router';
import { useEffect } from 'react';

import { markIntroSeen } from '@/shared/lib/first-run/intro-seen-storage';

/** Marks the intro seen when the user leaves the `(onboarding)` group. */
export function useMarkIntroSeenOnExit() {
    const segments: string[] = useSegments();
    const inIntro = segments[0] === '(onboarding)';

    useEffect(() => {
        if (!inIntro) return;
        return () => {
            void markIntroSeen();
        };
    }, [inIntro]);
}
