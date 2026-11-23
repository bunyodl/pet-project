import { Easing, type EasingFunction } from 'react-native-reanimated';

import { motion } from '@/shared/config/motion';

export const LAUNCH_CYCLE_MS = motion.launch;
export const REDUCED_MOTION_HOLD_MS = 800;

export const OCTAGON_BOX = 240;
export const OCTAGON_VIEWBOX = 300;
export const OCTAGON_POINTS =
    '90,8 210,8 292,90 292,210 210,292 90,292 8,210 8,90';
export const OCTAGON_FILL = '#3277FF';
export const OCTAGON_STROKE = '#ffffff';
export const OCTAGON_STROKE_WIDTH = 5;
export const DASH_LENGTH = 1000;

export const LOGO_WIDTH = 130;
export const LOGO_HEIGHT = 104;
export const LOGO_COLOR = '#ffffff';

export type Keyframe = { at: number; value: number; easing?: EasingFunction };

const linear = Easing.linear;
const easeOut = Easing.bezierFn(0, 0, 0.58, 1);
const draw = Easing.bezierFn(0.5, 0, 0.3, 1);
const drop = Easing.bezierFn(0.3, 0.7, 0.2, 1);
const zoom = Easing.bezierFn(0.6, 0, 0.4, 1);

// `at` is a fraction of the 3.6 s cycle; the first frame holds the start value.
// Every track ends at 0.7, when the zoom-through is over and the cover is gone.
export const tracks = {
    dashOffset: [
        { at: 0.1, value: 1000 },
        { at: 0.34, value: 0, easing: draw },
        { at: 0.7, value: 0 },
    ],
    fillOpacity: [
        { at: 0.34, value: 0 },
        { at: 0.38, value: 0.9, easing: easeOut },
        { at: 0.48, value: 0.25, easing: easeOut },
        { at: 0.7, value: 0.25 },
    ],
    dropY: [
        { at: 0.3, value: 0 },
        { at: 0.36, value: -8, easing: drop },
        { at: 0.42, value: 4, easing: drop },
        { at: 0.48, value: 0, easing: drop },
        { at: 0.7, value: 0 },
    ],
    dropScale: [
        { at: 0.3, value: 1 },
        { at: 0.36, value: 1.06, easing: drop },
        { at: 0.42, value: 0.96, easing: drop },
        { at: 0.48, value: 1, easing: drop },
        { at: 0.7, value: 1 },
    ],
    zoomScale: [
        { at: 0.52, value: 1 },
        { at: 0.7, value: 24, easing: zoom },
    ],
    zoomOpacity: [
        { at: 0.52, value: 1 },
        { at: 0.7, value: 0, easing: zoom },
    ],
    coverOpacity: [
        { at: 0.58, value: 1 },
        { at: 0.7, value: 0, easing: linear },
    ],
} satisfies Record<string, Keyframe[]>;
