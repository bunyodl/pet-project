import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import Svg, { Polygon } from 'react-native-svg';
import { useCSSVariable } from 'uniwind';

import { useLoopAnimation } from '@/shared/hooks/use-loop-animation';

import { FULL_TURN_DEG, SPIN_MARK } from '../config/wrapped-scene';

export function SpinningMark() {
    const onDark = useCSSVariable('--color-on-dark');
    const stroke = typeof onDark === 'string' ? onDark : undefined;
    const turn = useLoopAnimation({
        from: 0,
        to: FULL_TURN_DEG,
        duration: SPIN_MARK.turnMs,
        reverse: false,
    });
    const spin = useAnimatedStyle(() => ({
        transform: [{ rotate: `${turn.get()}deg` }],
    }));

    return (
        <Animated.View
            style={[
                {
                    position: 'absolute',
                    left: SPIN_MARK.left,
                    top: SPIN_MARK.top,
                },
                spin,
            ]}
        >
            <Svg
                width={SPIN_MARK.size}
                height={SPIN_MARK.size}
                viewBox={SPIN_MARK.viewBox}
            >
                {[SPIN_MARK.outer, SPIN_MARK.inner].map(ring => (
                    <Polygon
                        key={ring.points}
                        points={ring.points}
                        fill="none"
                        stroke={stroke}
                        strokeOpacity={SPIN_MARK.strokeOpacity}
                        strokeWidth={ring.width}
                    />
                ))}
            </Svg>
        </Animated.View>
    );
}
