import { use } from 'react';
import { View } from 'react-native';
import Animated, {
    Easing,
    interpolate,
    useAnimatedProps,
} from 'react-native-reanimated';
import Svg, { Circle } from 'react-native-svg';
import { useCSSVariable } from 'uniwind';

import { Text } from '@/shared/ui/text';

import { ENTRANCE_CURVE, SLIDE_SECONDS } from '../../config/wrapped-timeline';
import { SlideTimelineContext } from '../../model/slide-timeline-context';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

const RING = {
    size: 180,
    viewBox: 160,
    center: 80,
    radius: 70,
    stroke: 14,
    circumference: 440,
    trackOpacity: 0.15,
    fromSeconds: 0.6,
    toSeconds: 2,
};

export function AccuracyRing({ percent }: { percent: number }) {
    const t = use(SlideTimelineContext);
    const onDark = useCSSVariable('--color-on-dark');
    const color = typeof onDark === 'string' ? onDark : undefined;
    const filled = RING.circumference * (1 - percent / 100);
    const ring = useAnimatedProps(() => {
        const now = t ? t.get() : SLIDE_SECONDS;
        const linear = Math.min(
            Math.max(
                (now - RING.fromSeconds) / (RING.toSeconds - RING.fromSeconds),
                0,
            ),
            1,
        );
        const { x1, y1, x2, y2 } = ENTRANCE_CURVE;
        const progress = Easing.bezierFn(x1, y1, x2, y2)(linear);
        return {
            strokeDashoffset: interpolate(
                progress,
                [0, 1],
                [RING.circumference, filled],
            ),
        };
    });

    return (
        <View
            className="items-center justify-center"
            style={{ width: RING.size, height: RING.size }}
        >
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
            <Text className="font-display text-on-dark leading-numeral text-[48px]">
                {`${percent}%`}
            </Text>
        </View>
    );
}
