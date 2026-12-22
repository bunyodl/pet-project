import { FadeIn, FadeOut, ReduceMotion } from 'react-native-reanimated';

import type { StatKey } from '@/features/score-round';

import { motion } from '@/shared/config/motion';

export const FULL_FIGHT = '0';

export const FIGHT_STAT_KEYS: readonly StatKey[] = [
    'knockdowns',
    'sigStrikes',
    'takedowns',
    'submissionAttempts',
    'reversals',
    'controlTime',
];

export const STATS_FADE_IN = FadeIn.duration(motion.fast).reduceMotion(
    ReduceMotion.System,
);
export const STATS_FADE_OUT = FadeOut.duration(motion.fast).reduceMotion(
    ReduceMotion.System,
);
