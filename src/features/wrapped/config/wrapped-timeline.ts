import { motion } from '@/shared/config/motion';

export const SLIDE_SECONDS = motion.story / 1000;
export const ENTRANCE_SECONDS = 0.6;
export const ENTRANCE_CURVE = { x1: 0.2, y1: 0.8, x2: 0.2, y2: 1 } as const;
export const RISE_FROM_Y = 24;
export const POP_FROM_SCALE = 0.6;
