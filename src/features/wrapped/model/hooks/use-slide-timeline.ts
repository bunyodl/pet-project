import {
    useAnimatedReaction,
    useFrameCallback,
    useReducedMotion,
    useSharedValue,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

import { SLIDE_SECONDS } from '../../config/wrapped-timeline';

const MS_PER_SECOND = 1000;

export function useSlideTimeline() {
    const reduced = useReducedMotion();
    const t = useSharedValue(reduced ? SLIDE_SECONDS : 0);
    const clock = useFrameCallback(({ timeSincePreviousFrame }) => {
        'worklet';
        const step = (timeSincePreviousFrame ?? 0) / MS_PER_SECOND;
        t.set(Math.min(SLIDE_SECONDS, t.get() + step));
    }, !reduced);
    const stop = () => clock.setActive(false);

    useAnimatedReaction(
        () => t.get() >= SLIDE_SECONDS,
        (ended, wasEnded) => {
            if (ended && !wasEnded) {
                scheduleOnRN(stop);
            }
        },
    );

    return {
        t,
        reduced,
        setRunning: (running: boolean) =>
            clock.setActive(running && !reduced && t.get() < SLIDE_SECONDS),
    };
}
