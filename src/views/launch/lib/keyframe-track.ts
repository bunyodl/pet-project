import { withSequence, withTiming } from 'react-native-reanimated';

import {
    type Keyframe,
    LAUNCH_CYCLE_MS,
} from '@/views/launch/config/launch-motion';

export function startValue(track: readonly Keyframe[]): number {
    return track[0]?.value ?? 0;
}

export function playTrack(track: readonly Keyframe[], onFinish?: () => void) {
    let previousAt = 0;
    const lastIndex = track.length - 1;
    const steps = track.map(({ at, value, easing }, index) => {
        const duration = (at - previousAt) * LAUNCH_CYCLE_MS;
        previousAt = at;
        return withTiming(
            value,
            easing ? { duration, easing } : { duration },
            index === lastIndex ? onFinish : undefined,
        );
    });
    return withSequence(...steps);
}
