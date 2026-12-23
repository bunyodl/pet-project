import Animated, { useReducedMotion } from 'react-native-reanimated';
import Svg, { Polygon } from 'react-native-svg';

import {
    BEAM_ORIGIN,
    sweep,
    TIP_END,
    TIP_START,
} from '@/views/onboarding/config/shared/sweep-beams';

interface BeamSide {
    color: string;
    opacity: number;
    fromDeg: number;
    toDeg: number;
}

export interface SweepBeamsConfig {
    width: number;
    height: number;
    top: number;
    edgeOffset: number;
    durationMs: number;
    left: BeamSide;
    right: BeamSide;
}

export function SweepBeams({ config }: { config: SweepBeamsConfig }) {
    const reduced = useReducedMotion();
    const { width, height, top, edgeOffset, durationMs } = config;
    const points = `${width * TIP_START},0 ${width * TIP_END},0 ${width},${height} 0,${height}`;
    const beams = [
        { edge: 'left', side: config.left },
        { edge: 'right', side: config.right },
    ] as const;

    return beams.map(({ edge, side }) => (
        <Animated.View
            key={edge}
            aria-hidden
            className="absolute"
            style={[
                { top, width, height, [edge]: edgeOffset },
                { transformOrigin: BEAM_ORIGIN },
                reduced ? undefined : sweep(side, durationMs),
            ]}
        >
            <Svg width={width} height={height}>
                <Polygon points={points} fill={side.color} fillOpacity={side.opacity} />
            </Svg>
        </Animated.View>
    ));
}
