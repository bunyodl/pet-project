import Animated from 'react-native-reanimated';
import { Polygon } from 'react-native-svg';

import {
    DASH_LENGTH,
    INNER_OCTAGON,
    OUTER_OCTAGON,
} from '@/views/onboarding/config/intro-1/intro-1-motion';
import { BRAND_BLUE, WHITE } from '@/views/onboarding/config/shared/onboarding-style';
import type { useOctagonFloor } from '@/views/onboarding/model/hooks/use-octagon-floor';

const AnimatedPolygon = Animated.createAnimatedComponent(Polygon);

type FloorOctagonsProps = Pick<ReturnType<typeof useOctagonFloor>, 'outerProps' | 'innerProps'>;

export function FloorOctagons({ outerProps, innerProps }: FloorOctagonsProps) {
    return (
        <>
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
        </>
    );
}
