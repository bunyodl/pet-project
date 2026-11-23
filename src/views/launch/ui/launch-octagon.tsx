import type { ComponentProps } from 'react';
import Animated from 'react-native-reanimated';
import Svg, { Polygon } from 'react-native-svg';

import {
    DASH_LENGTH,
    OCTAGON_BOX,
    OCTAGON_FILL,
    OCTAGON_POINTS,
    OCTAGON_STROKE,
    OCTAGON_STROKE_WIDTH,
    OCTAGON_VIEWBOX,
} from '@/views/launch/config/launch-motion';

const AnimatedPolygon = Animated.createAnimatedComponent(Polygon);

type AnimatedPolygonProps = ComponentProps<
    typeof AnimatedPolygon
>['animatedProps'];

type LaunchOctagonProps = {
    fillProps: AnimatedPolygonProps;
    outlineProps: AnimatedPolygonProps;
};

export function LaunchOctagon({ fillProps, outlineProps }: LaunchOctagonProps) {
    return (
        <Svg
            aria-hidden
            width={OCTAGON_BOX}
            height={OCTAGON_BOX}
            viewBox={`0 0 ${OCTAGON_VIEWBOX} ${OCTAGON_VIEWBOX}`}
            style={{ position: 'absolute' }}
        >
            <AnimatedPolygon
                points={OCTAGON_POINTS}
                fill={OCTAGON_FILL}
                animatedProps={fillProps}
            />
            <AnimatedPolygon
                points={OCTAGON_POINTS}
                fill="none"
                stroke={OCTAGON_STROKE}
                strokeWidth={OCTAGON_STROKE_WIDTH}
                strokeLinejoin="round"
                strokeDasharray={DASH_LENGTH}
                animatedProps={outlineProps}
            />
        </Svg>
    );
}
