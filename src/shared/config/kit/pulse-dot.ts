import { motion } from '@/shared/config/motion';

export const RIPPLE = {
    animationName: {
        from: { opacity: 0.7, transform: [{ scale: 1 }] },
        to: { opacity: 0, transform: [{ scale: 2.6 }] },
    },
    animationDuration: motion.pulse,
    animationTimingFunction: 'ease-out',
    animationIterationCount: 'infinite',
} as const;
