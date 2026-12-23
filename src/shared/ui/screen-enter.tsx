import type { ReactNode } from 'react';
import Animated, { useReducedMotion } from 'react-native-reanimated';

import { SCREEN_ENTER } from '@/shared/config/kit/screen-enter';
import { PinnedLayer } from '@/shared/ui/pinned-back';

/** Wraps a screen's content so it fades and rises in when the screen opens. */
export function ScreenEnter({ children }: { children: ReactNode }) {
    const reduced = useReducedMotion();

    return (
        <Animated.View style={reduced ? undefined : SCREEN_ENTER} className="flex-1">
            <PinnedLayer>{children}</PinnedLayer>
        </Animated.View>
    );
}
