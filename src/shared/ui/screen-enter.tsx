import type { ReactNode } from 'react';
import Animated, { useReducedMotion } from 'react-native-reanimated';

import { PinnedLayer } from '@/shared/ui/pinned-back';

const ENTER = {
    animationName: {
        from: { opacity: 0, transform: [{ translateY: 10 }] },
        to: { opacity: 1, transform: [{ translateY: 0 }] },
    },
    animationDuration: 250,
    animationTimingFunction: 'ease-out',
    animationFillMode: 'both',
} as const;

/** Wraps a screen's content so it fades and rises in when the screen opens. */
export function ScreenEnter({ children }: { children: ReactNode }) {
    const reduced = useReducedMotion();

    return (
        <Animated.View style={reduced ? undefined : ENTER} className="flex-1">
            <PinnedLayer>{children}</PinnedLayer>
        </Animated.View>
    );
}
