import Animated from 'react-native-reanimated';
import Svg, { Circle } from 'react-native-svg';

import {
    FADE_RADIUS,
    FLOOR_BOX,
    FLOOR_PERSPECTIVE,
    FLOOR_TILT,
    FLOOR_VIEWBOX,
    RING_CENTER,
} from '@/views/onboarding/config/intro-1/intro-1-motion';
import { WHITE } from '@/views/onboarding/config/shared/onboarding-style';
import { useOctagonFloor } from '@/views/onboarding/model/hooks/use-octagon-floor';
import { FloorOctagons } from '@/views/onboarding/ui/intro-1/floor-octagons';
import { FloorRipples } from '@/views/onboarding/ui/intro-1/floor-ripples';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

const FLOOR_TRANSFORM = [{ perspective: FLOOR_PERSPECTIVE }, { rotateX: FLOOR_TILT }];

export function OctagonFloor() {
    const { blueRippleProps, whiteRippleProps, outerProps, innerProps, fadeProps } =
        useOctagonFloor();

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
            <Svg width={FLOOR_BOX} height={FLOOR_BOX} viewBox={FLOOR_VIEWBOX} fill="none">
                <FloorRipples
                    blueRippleProps={blueRippleProps}
                    whiteRippleProps={whiteRippleProps}
                />
                <FloorOctagons outerProps={outerProps} innerProps={innerProps} />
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
