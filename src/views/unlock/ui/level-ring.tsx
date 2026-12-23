import Animated, { useReducedMotion } from 'react-native-reanimated';
import Svg, { Circle } from 'react-native-svg';
import { useCSSVariable } from 'uniwind';

import { RING, RING_CENTER, RING_DRAW, RING_TURN } from '../config/unlock-motion';
import { asColor } from '../lib/as-color';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

export function LevelRing() {
    const reduced = useReducedMotion();
    const track = asColor(useCSSVariable('--color-on-dark-fill'));
    const progress = asColor(useCSSVariable('--color-primary'));

    return (
        <Svg
            aria-hidden
            width={RING.size}
            height={RING.size}
            style={{ position: 'absolute', transform: RING_TURN }}
        >
            <Circle
                cx={RING_CENTER}
                cy={RING_CENTER}
                r={RING.radius}
                fill="none"
                stroke={track}
                strokeWidth={RING.stroke}
            />
            <AnimatedCircle
                cx={RING_CENTER}
                cy={RING_CENTER}
                r={RING.radius}
                fill="none"
                stroke={progress}
                strokeWidth={RING.stroke}
                strokeLinecap="round"
                strokeDasharray={RING.circumference}
                strokeDashoffset={0}
                animatedProps={reduced ? undefined : RING_DRAW}
            />
        </Svg>
    );
}
