import Animated, {
    interpolate,
    useAnimatedStyle,
} from 'react-native-reanimated';

import { WrappedGlow } from '@/features/wrapped';

import { useLoopAnimation } from '@/shared/hooks/use-loop-animation';

import { type DriftBlob, EASE_IN_OUT } from '../config/wrapped-scene';

export function DriftingGlow({ blob }: { blob: DriftBlob }) {
    const { from, to } = blob;
    const progress = useLoopAnimation({
        from: 0,
        to: 1,
        duration: blob.halfCycleMs,
        easing: EASE_IN_OUT,
    });
    const drift = useAnimatedStyle(() => ({
        transform: [
            { translateX: interpolate(progress.get(), [0, 1], [from.x, to.x]) },
            { translateY: interpolate(progress.get(), [0, 1], [from.y, to.y]) },
            {
                scale: interpolate(
                    progress.get(),
                    [0, 1],
                    [from.scale, to.scale],
                ),
            },
        ],
    }));

    return (
        <Animated.View
            style={[
                { position: 'absolute', opacity: blob.opacity },
                blob.position,
                drift,
            ]}
        >
            <WrappedGlow size={blob.size} />
        </Animated.View>
    );
}
