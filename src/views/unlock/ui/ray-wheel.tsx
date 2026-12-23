import Animated, { useReducedMotion } from 'react-native-reanimated';
import Svg, { Polygon } from 'react-native-svg';
import { useCSSVariable } from 'uniwind';

import { RAY_GEOMETRY, RAYS, SPIN } from '../config/unlock-motion';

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
                top: RAYS.centerTop - RAY_GEOMETRY.center,
                marginLeft: -RAY_GEOMETRY.center,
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
                {RAY_GEOMETRY.angles.map((angle, index) => (
                    <Polygon
                        key={angle}
                        points={RAY_GEOMETRY.points}
                        fill={fill}
                        fillOpacity={index % 2 ? RAYS.opacity.odd : RAYS.opacity.even}
                        transform={`rotate(${String(angle)} ${String(RAY_GEOMETRY.center)} ${String(RAY_GEOMETRY.center)})`}
                    />
                ))}
            </Svg>
        </Animated.View>
    );
}
