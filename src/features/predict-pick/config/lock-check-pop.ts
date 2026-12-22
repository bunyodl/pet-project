import { Easing, Keyframe, ReduceMotion } from 'react-native-reanimated';

const POP_MS = 500;
const POP_EASING = Easing.bezier(0.2, 0.9, 0.3, 1.25);

export const lockCheckPop = new Keyframe({
    0: { opacity: 0, transform: [{ scale: 0.4 }] },
    60: { opacity: 1, transform: [{ scale: 1.15 }], easing: POP_EASING },
    100: { transform: [{ scale: 1 }], easing: POP_EASING },
})
    .duration(POP_MS)
    .reduceMotion(ReduceMotion.System);
