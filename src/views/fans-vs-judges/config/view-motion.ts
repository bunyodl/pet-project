import { FadeIn, ReduceMotion } from 'react-native-reanimated';

import { motion } from '@/shared/config/motion';

export const FADE_IN = FadeIn.duration(motion.fast).reduceMotion(ReduceMotion.System);
