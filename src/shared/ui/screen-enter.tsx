import type { ReactNode } from 'react';
import Animated, { Keyframe, ReduceMotion } from 'react-native-reanimated';

import { PinnedLayer } from '@/shared/ui/pinned-back';

// Fade in while rising 10 px, 250 ms; stays still when the system asks for
// reduced motion.
const ENTER = new Keyframe({
    0: { opacity: 0, transform: [{ translateY: 10 }] },
    100: { opacity: 1, transform: [{ translateY: 0 }] },
})
    .duration(250)
    .reduceMotion(ReduceMotion.System);

/** Wraps a screen's content so it fades and rises in when the screen opens. */
export function ScreenEnter({ children }: { children: ReactNode }) {
    return (
        <Animated.View entering={ENTER} className="flex-1">
            <PinnedLayer>{children}</PinnedLayer>
        </Animated.View>
    );
}
