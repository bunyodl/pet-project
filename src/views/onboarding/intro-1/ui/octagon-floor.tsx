import Animated from 'react-native-reanimated';
import Svg, { Circle, Polygon } from 'react-native-svg';

import {
    DASH_LENGTH,
    FADE_RADIUS,
    FLOOR_BOX,
    FLOOR_PERSPECTIVE,
    FLOOR_TILT,
    FLOOR_VIEWBOX,
    INNER_OCTAGON,
    OUTER_OCTAGON,
    RING_CENTER,
    RING_RADIUS,
} from '@/views/onboarding/intro-1/config/intro-1-motion';
import { useOctagonFloor } from '@/views/onboarding/intro-1/model/hooks/use-octagon-floor';
import {
    BRAND_BLUE,
    WHITE,
} from '@/views/onboarding/shared/config/onboarding-style';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);
const AnimatedPolygon = Animated.createAnimatedComponent(Polygon);

const FLOOR_TRANSFORM = [
    { perspective: FLOOR_PERSPECTIVE },
    { rotateX: FLOOR_TILT },
];

export function OctagonFloor() {
    const {
        blueRippleProps,
        whiteRippleProps,
        outerProps,
        innerProps,
        fadeProps,
    } = useOctagonFloor();

    return (
        <Animated.View
            aria-hidden
            className="absolute top-[205px] left-[45px]"
            style={{
                width: FLOOR_BOX,
                height: FLOOR_BOX,
                transform: FLOOR_TRANSFORM,
            }}
        >
            <Svg
                width={FLOOR_BOX}
                height={FLOOR_BOX}
                viewBox={FLOOR_VIEWBOX}
                fill="none"
            >
                <AnimatedCircle
                    cx={RING_CENTER.x}
                    cy={RING_CENTER.y}
                    r={RING_RADIUS}
                    stroke={BRAND_BLUE}
                    animatedProps={blueRippleProps}
                />
                <AnimatedCircle
                    cx={RING_CENTER.x}
                    cy={RING_CENTER.y}
                    r={RING_RADIUS}
                    stroke={WHITE}
                    strokeOpacity={0.5}
                    animatedProps={whiteRippleProps}
                />
                <AnimatedPolygon
                    points={OUTER_OCTAGON}
                    stroke={WHITE}
                    strokeOpacity={0.85}
                    strokeWidth={3}
                    strokeDasharray={DASH_LENGTH}
                    animatedProps={outerProps}
                />
                <AnimatedPolygon
                    points={INNER_OCTAGON}
                    stroke={BRAND_BLUE}
                    strokeWidth={2}
                    strokeDasharray={DASH_LENGTH}
                    animatedProps={innerProps}
                />
                <AnimatedCircle
                    cx={RING_CENTER.x}
                    cy={RING_CENTER.y}
                    r={FADE_RADIUS}
                    stroke={WHITE}
                    strokeOpacity={0.35}
                    strokeWidth={2}
                    animatedProps={fadeProps}
                />
            </Svg>
        </Animated.View>
    );
}
