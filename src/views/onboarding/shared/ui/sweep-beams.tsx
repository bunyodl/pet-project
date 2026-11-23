import Animated, { useReducedMotion } from 'react-native-reanimated';
import Svg, { Polygon } from 'react-native-svg';

import {
    BRAND_BLUE,
    WHITE,
} from '@/views/onboarding/shared/config/onboarding-style';

const BEAM_POINTS = '78.2,0 91.8,0 170,540 0,540';
const BEAM_ORIGIN = '50% 0%';

const sweep = (from: number, to: number) =>
    ({
        animationName: {
            '0%': { transform: [{ rotate: `${from}deg` }] },
            '50%': { transform: [{ rotate: `${to}deg` }] },
            '100%': { transform: [{ rotate: `${from}deg` }] },
        },
        animationDuration: 7000,
        animationTimingFunction: 'ease-in-out',
        animationIterationCount: 'infinite',
    }) as const;

const BEAMS = [
    {
        side: 'left-[-10px]',
        color: WHITE,
        opacity: 0.07,
        motion: sweep(-16, 9),
    },
    {
        side: 'right-[-10px]',
        color: BRAND_BLUE,
        opacity: 0.12,
        motion: sweep(16, -9),
    },
] as const;

export function SweepBeams() {
    const reduced = useReducedMotion();

    return BEAMS.map(({ side, color, opacity, motion }) => (
        <Animated.View
            key={side}
            aria-hidden
            className={`absolute top-[-30px] h-[540px] w-[170px] ${side}`}
            style={[
                { transformOrigin: BEAM_ORIGIN },
                reduced ? undefined : motion,
            ]}
        >
            <Svg width={170} height={540}>
                <Polygon
                    points={BEAM_POINTS}
                    fill={color}
                    fillOpacity={opacity}
                />
            </Svg>
        </Animated.View>
    ));
}
