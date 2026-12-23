import { use } from 'react';
import { Easing, interpolate, useAnimatedProps } from 'react-native-reanimated';

import { RING } from '../../config/accuracy-ring';
import { ENTRANCE_CURVE, SLIDE_SECONDS } from '../../config/wrapped-timeline';
import { SlideTimelineContext } from '../slide-timeline-context';

export function useRingFill(percent: number) {
    const t = use(SlideTimelineContext);
    const filled = RING.circumference * (1 - percent / 100);

    return useAnimatedProps(() => {
        const now = t ? t.get() : SLIDE_SECONDS;
        const linear = Math.min(
            Math.max((now - RING.fromSeconds) / (RING.toSeconds - RING.fromSeconds), 0),
            1,
        );
        const { x1, y1, x2, y2 } = ENTRANCE_CURVE;
        const progress = Easing.bezierFn(x1, y1, x2, y2)(linear);
        return {
            strokeDashoffset: interpolate(progress, [0, 1], [RING.circumference, filled]),
        };
    });
}
