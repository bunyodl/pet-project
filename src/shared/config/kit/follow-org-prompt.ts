import { motion, riseOffset } from '@/shared/config/motion';

export const RISE_IN = {
    animationName: {
        from: { opacity: 0, transform: [{ translateY: riseOffset }] },
        to: { opacity: 1, transform: [{ translateY: 0 }] },
    },
    animationDuration: motion.fast,
    animationTimingFunction: 'ease',
    animationFillMode: 'both',
} as const;
