import Animated from 'react-native-reanimated';
import { Circle } from 'react-native-svg';

import { RING_CENTER, RING_RADIUS } from '@/views/onboarding/config/intro-1/intro-1-motion';
import { BRAND_BLUE, WHITE } from '@/views/onboarding/config/shared/onboarding-style';
import type { useOctagonFloor } from '@/views/onboarding/model/hooks/use-octagon-floor';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

type FloorRipplesProps = Pick<
    ReturnType<typeof useOctagonFloor>,
    'blueRippleProps' | 'whiteRippleProps'
>;

export function FloorRipples({ blueRippleProps, whiteRippleProps }: FloorRipplesProps) {
    return (
        <>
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
        </>
    );
}
