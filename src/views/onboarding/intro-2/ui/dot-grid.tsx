import Animated, { useReducedMotion } from 'react-native-reanimated';
import Svg, { Circle, Defs, Pattern, Rect } from 'react-native-svg';

import {
    GRID_DOT_OPACITY,
    GRID_DOT_RADIUS,
    GRID_DRIFT_MS,
    GRID_SIZE,
} from '@/views/onboarding/intro-2/config/intro-2-motion';
import { BRAND_BLUE } from '@/views/onboarding/shared/config/onboarding-style';

const DRIFT = {
    animationName: {
        from: { transform: [{ translateX: 0 }, { translateY: 0 }] },
        to: {
            transform: [{ translateX: GRID_SIZE }, { translateY: GRID_SIZE }],
        },
    },
    animationDuration: GRID_DRIFT_MS,
    animationTimingFunction: 'linear',
    animationIterationCount: 'infinite',
} as const;

export function DotGrid() {
    const reduced = useReducedMotion();

    return (
        <Animated.View
            aria-hidden
            className="absolute -top-6 right-0 bottom-0 -left-6"
            style={reduced ? undefined : DRIFT}
        >
            <Svg width="100%" height="100%">
                <Defs>
                    <Pattern
                        id="grid"
                        width={GRID_SIZE}
                        height={GRID_SIZE}
                        patternUnits="userSpaceOnUse"
                    >
                        <Circle
                            cx={GRID_SIZE / 2}
                            cy={GRID_SIZE / 2}
                            r={GRID_DOT_RADIUS}
                            fill={BRAND_BLUE}
                            fillOpacity={GRID_DOT_OPACITY}
                        />
                    </Pattern>
                </Defs>
                <Rect width="100%" height="100%" fill="url(#grid)" />
            </Svg>
        </Animated.View>
    );
}
