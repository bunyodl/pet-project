import Animated, { useReducedMotion } from 'react-native-reanimated';
import Svg, { Circle } from 'react-native-svg';
import { useCSSVariable } from 'uniwind';

import { RING, RING_DRAW, RING_TURN } from '../config/unlock-motion';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);
const CENTER = RING.size / 2;

function asColor(value: string | number | undefined): string | undefined {
    return typeof value === 'string' ? value : undefined;
}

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
                cx={CENTER}
                cy={CENTER}
                r={RING.radius}
                fill="none"
                stroke={track}
                strokeWidth={RING.stroke}
            />
            <AnimatedCircle
                cx={CENTER}
                cy={CENTER}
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
