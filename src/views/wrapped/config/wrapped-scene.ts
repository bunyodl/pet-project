import { Easing } from 'react-native-reanimated';

export const EASE_IN_OUT = Easing.bezier(0.42, 0, 0.58, 1);

export interface DriftBlob {
    size: number;
    position: { left?: number; right?: number; top?: number; bottom?: number };
    opacity: number;
    halfCycleMs: number;
    from: { x: number; y: number; scale: number };
    to: { x: number; y: number; scale: number };
}

export const DRIFT_BLOBS: DriftBlob[] = [
    {
        size: 380,
        position: { left: -120, top: -80 },
        opacity: 0.55,
        halfCycleMs: 4500,
        from: { x: 0, y: 0, scale: 1 },
        to: { x: 40, y: -30, scale: 1.15 },
    },
    {
        size: 420,
        position: { right: -140, bottom: -60 },
        opacity: 0.35,
        halfCycleMs: 5500,
        from: { x: 0, y: 0, scale: 1.1 },
        to: { x: -50, y: 40, scale: 0.95 },
    },
];

export const SPIN_MARK = {
    size: 560,
    viewBox: '0 0 300 300',
    left: -85,
    top: 140,
    turnMs: 60000,
    strokeOpacity: 0.1,
    outer: {
        points: '90,8 210,8 292,90 292,210 210,292 90,292 8,210 8,90',
        width: 1.5,
    },
    inner: {
        points: '105,40 195,40 260,105 260,195 195,260 105,260 40,195 40,105',
        width: 1,
    },
} as const;

export const FULL_TURN_DEG = 360;
export const CONTROL_HIT_SLOP = 2;

export const PREVIEW_SECONDS = [0, 0.5, 1, 1.5, 2, 2.5, 3, 5];
export const PREVIEW_NUDGE_SECONDS = 0.1;
