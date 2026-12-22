import Animated, { useReducedMotion } from 'react-native-reanimated';
import Svg, { Polygon } from 'react-native-svg';
import { useCSSVariable } from 'uniwind';

import { RAY_GEOMETRY, RAYS, SPIN } from '../config/unlock-motion';

const { center: CENTER, points: RAY_POINTS, angles: RAY_ANGLES } = RAY_GEOMETRY;

export function RayWheel() {
    const reduced = useReducedMotion();
    const color = useCSSVariable('--color-on-dark');
    const fill = typeof color === 'string' ? color : undefined;

    return (
        <Animated.View
            aria-hidden
            pointerEvents="none"
            className="absolute left-1/2"
            style={{
                width: RAYS.box,
                height: RAYS.box,
                top: RAYS.centerTop - CENTER,
                marginLeft: -CENTER,
                ...(reduced
                    ? {}
                    : {
                          animationName: SPIN,
                          animationDuration: RAYS.spinMs,
                          animationTimingFunction: 'linear',
                          animationIterationCount: 'infinite',
                      }),
            }}
        >
            <Svg width={RAYS.box} height={RAYS.box}>
                {RAY_ANGLES.map((angle, index) => (
                    <Polygon
                        key={angle}
                        points={RAY_POINTS}
                        fill={fill}
                        fillOpacity={
                            index % 2 ? RAYS.opacity.odd : RAYS.opacity.even
                        }
                        transform={`rotate(${String(angle)} ${String(CENTER)} ${String(CENTER)})`}
                    />
                ))}
            </Svg>
        </Animated.View>
    );
}
