import Animated from 'react-native-reanimated';
import Svg, { Circle } from 'react-native-svg';
import { useCSSVariable } from 'uniwind';

import { RING } from '../../config/accuracy-ring';
import { useRingFill } from '../../model/hooks/use-ring-fill';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

export function AccuracyRingArt({ percent }: { percent: number }) {
    const onDark = useCSSVariable('--color-on-dark');
    const color = typeof onDark === 'string' ? onDark : undefined;
    const ring = useRingFill(percent);

    return (
        <Svg
            aria-hidden
            width={RING.size}
            height={RING.size}
            viewBox={`0 0 ${RING.viewBox} ${RING.viewBox}`}
            style={{
                position: 'absolute',
                transform: [{ rotate: '-90deg' }],
            }}
        >
            <Circle
                cx={RING.center}
                cy={RING.center}
                r={RING.radius}
                fill="none"
                stroke={color}
                strokeOpacity={RING.trackOpacity}
                strokeWidth={RING.stroke}
            />
            <AnimatedCircle
                cx={RING.center}
                cy={RING.center}
                r={RING.radius}
                fill="none"
                stroke={color}
                strokeWidth={RING.stroke}
                strokeLinecap="round"
                strokeDasharray={RING.circumference}
                animatedProps={ring}
            />
        </Svg>
    );
}
