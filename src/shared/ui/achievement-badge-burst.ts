import { Keyframe, ReduceMotion } from 'react-native-reanimated';

import { BURST_EASING, BURST_MS } from '@/shared/config/kit/achievement-badge';

export function burstIn(delay: number) {
    return new Keyframe({
        0: { opacity: 0, transform: [{ scale: 0.2 }] },
        55: {
            opacity: 1,
            transform: [{ scale: 1.15 }],
            easing: BURST_EASING,
        },
        100: { transform: [{ scale: 1 }], easing: BURST_EASING },
    })
        .duration(BURST_MS)
        .delay(delay)
        .reduceMotion(ReduceMotion.System);
}
