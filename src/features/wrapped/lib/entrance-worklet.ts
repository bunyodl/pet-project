import { Easing, interpolate } from 'react-native-reanimated';

import {
    ENTRANCE_CURVE,
    ENTRANCE_SECONDS,
    POP_FROM_SCALE,
    RISE_FROM_Y,
} from '../config/wrapped-timeline';
import type { EntranceKind } from '../types/wrapped-slide.type';

function entranceProgress(t: number, delay: number): number {
    'worklet';
    const linear = Math.min(Math.max((t - delay) / ENTRANCE_SECONDS, 0), 1);
    const { x1, y1, x2, y2 } = ENTRANCE_CURVE;
    return Easing.bezierFn(x1, y1, x2, y2)(linear);
}

export function entranceStyle(kind: EntranceKind, t: number, delay: number) {
    'worklet';
    const progress = entranceProgress(t, delay);
    switch (kind) {
        case 'rise':
            return {
                opacity: progress,
                transform: [
                    {
                        translateY: interpolate(
                            progress,
                            [0, 1],
                            [RISE_FROM_Y, 0],
                        ),
                    },
                ],
            };
        case 'pop':
            return {
                opacity: progress,
                transform: [
                    {
                        scale: interpolate(
                            progress,
                            [0, 1],
                            [POP_FROM_SCALE, 1],
                        ),
                    },
                ],
            };
        case 'grow':
            return { transform: [{ scaleX: progress }] };
        case 'growy':
            return { transform: [{ scaleY: progress }] };
    }
}
