import { FadeIn, FadeOut, ReduceMotion, SlideInDown, SlideOutDown } from 'react-native-reanimated';

import { easing, motion } from '@/shared/config/motion';

export const BOTTOM_PADDING = 28;
export const CLOSE_DISTANCE = 100;
export const CLOSE_VELOCITY = 800;

export const scrimIn = FadeIn.duration(motion.fast).reduceMotion(ReduceMotion.System);
export const scrimOut = FadeOut.duration(motion.fast).reduceMotion(ReduceMotion.System);
export const panelIn = SlideInDown.duration(motion.fast)
    .easing(easing.rise)
    .reduceMotion(ReduceMotion.System);
export const panelOut = SlideOutDown.duration(motion.fast)
    .easing(easing.rise)
    .reduceMotion(ReduceMotion.System);
