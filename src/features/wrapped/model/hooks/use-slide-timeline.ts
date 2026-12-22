import {
    useFrameCallback,
    useReducedMotion,
    useSharedValue,
} from 'react-native-reanimated';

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

    return {
        t,
        reduced,
        setRunning: (running: boolean) => clock.setActive(running && !reduced),
    };
}
