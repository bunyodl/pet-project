import Animated, { useReducedMotion } from 'react-native-reanimated';
import Svg, { Polygon } from 'react-native-svg';

type BeamSide = {
    color: string;
    opacity: number;
    fromDeg: number;
    toDeg: number;
};

export type SweepBeamsConfig = {
    width: number;
    height: number;
    top: number;
    edgeOffset: number;
    durationMs: number;
    left: BeamSide;
    right: BeamSide;
};

const BEAM_ORIGIN = '50% 0%';
const TIP_START = 0.46;
const TIP_END = 0.54;

const sweep = ({ fromDeg, toDeg }: BeamSide, durationMs: number) =>
    ({
        animationName: {
            '0%': { transform: [{ rotate: `${fromDeg}deg` }] },
            '50%': { transform: [{ rotate: `${toDeg}deg` }] },
            '100%': { transform: [{ rotate: `${fromDeg}deg` }] },
        },
        animationDuration: durationMs,
        animationTimingFunction: 'ease-in-out',
        animationIterationCount: 'infinite',
    }) as const;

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
                <Polygon
                    points={points}
                    fill={side.color}
                    fillOpacity={side.opacity}
                />
            </Svg>
        </Animated.View>
    ));
}
