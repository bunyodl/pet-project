import { useSegments } from 'expo-router';
import { useEffect } from 'react';

import { markIntroSeen } from '../../lib/intro-seen-storage';

export function useMarkIntroSeenOnExit() {
    const segments: string[] = useSegments();
    const inIntro = segments[0] === '(onboarding)';

    useEffect(() => {
        if (!inIntro) {
            return;
        }
        return () => {
            void markIntroSeen();
        };
    }, [inIntro]);
}
