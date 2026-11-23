import Animated, { useReducedMotion } from 'react-native-reanimated';
import Svg, { Polygon } from 'react-native-svg';

import {
    BEAM_LEFT_MOTION,
    BEAM_RIGHT_MOTION,
} from '@/views/onboarding/intro-3/config/intro-3-motion';
import {
    BRAND_BLUE,
    WHITE,
} from '@/views/onboarding/shared/config/onboarding-style';

const WIDTH = 190;
const HEIGHT = 520;
const POINTS = '87.4,0 102.6,0 190,520 0,520';
const ORIGIN = '50% 0%';

const BEAMS = [
    {
        side: 'left-[-20px]',
        color: BRAND_BLUE,
        opacity: 0.13,
        motion: BEAM_LEFT_MOTION,
    },
    {
        side: 'right-[-20px]',
        color: WHITE,
        opacity: 0.07,
        motion: BEAM_RIGHT_MOTION,
    },
] as const;

export function StageBeams() {
    const reduced = useReducedMotion();

    return BEAMS.map(({ side, color, opacity, motion }) => (
        <Animated.View
            key={side}
            aria-hidden
            className={`absolute top-[-40px] h-[520px] w-[190px] ${side}`}
            style={[{ transformOrigin: ORIGIN }, reduced ? undefined : motion]}
        >
            <Svg width={WIDTH} height={HEIGHT}>
                <Polygon points={POINTS} fill={color} fillOpacity={opacity} />
            </Svg>
        </Animated.View>
    ));
}
