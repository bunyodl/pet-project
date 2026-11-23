import { Easing } from 'react-native-reanimated';

// The UI kit's motion timings in ms; Reanimated reads them, not CSS classes.
export const motion = {
    fast: 300,
    pulse: 1400,
    story: 5000,
    launch: 3600,
    switchKnob: 200,
} as const;

// Pulse dips opacity 1 -> 0.35 -> 1; the toast rises 12px while fading in.
export const pulseLowOpacity = 0.35;
export const riseOffset = 12;

// CSS curves the kit names: ease-in-out for the pulse, default ease elsewhere.
const cssEase = Easing.bezier(0.25, 0.1, 0.25, 1);

export const easing = {
    pulse: Easing.bezier(0.42, 0, 0.58, 1),
    story: Easing.linear,
    rise: cssEase,
    switchKnob: cssEase,
};
