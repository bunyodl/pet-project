import { FadeIn, FadeOut, ReduceMotion } from 'react-native-reanimated';

import { motion } from '@/shared/config/motion';

export const FADE_IN = FadeIn.duration(motion.fast).reduceMotion(ReduceMotion.System);
export const FADE_OUT = FadeOut.duration(motion.fast).reduceMotion(ReduceMotion.System);
