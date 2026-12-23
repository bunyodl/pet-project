import { FadeIn, Keyframe, ReduceMotion } from 'react-native-reanimated';

import { easing, motion, riseOffset } from '@/shared/config/motion';

export const toastRiseIn = new Keyframe({
    0: { opacity: 0, transform: [{ translateY: riseOffset }] },
    100: {
        opacity: 1,
        transform: [{ translateY: 0 }],
        easing: easing.rise,
    },
}).duration(motion.fast);

export const toastFadeIn = FadeIn.duration(motion.fast)
    .easing(easing.rise)
    .reduceMotion(ReduceMotion.Never);
