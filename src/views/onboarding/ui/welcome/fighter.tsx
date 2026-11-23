import Animated, { useReducedMotion } from 'react-native-reanimated';
import Svg, { Circle, G, Path } from 'react-native-svg';
import { useCSSVariable } from 'uniwind';

import {
    FIGURE_SIZE,
    FIGURE_VIEWBOX,
    GLOVES,
    HEAD,
    LIMBS,
    TORSO,
    TRUNKS,
} from '@/views/onboarding/config/welcome/fighter-figure';
import {
    BOB_LEFT,
    BOB_RIGHT,
    FIGHTERS,
    MIRROR,
} from '@/views/onboarding/config/welcome/welcome-scene';

type FighterProps = { side: keyof typeof FIGHTERS };

const PLACEMENT = {
    left: 'left-[92px]',
    right: 'right-[92px]',
} as const;

export function Fighter({ side }: FighterProps) {
    const reduced = useReducedMotion();
    const navy = useCSSVariable('--color-navy');
    const { body, gloves } = FIGHTERS[side];
    const mirrored = side === 'right';
    const bob = mirrored ? BOB_RIGHT : BOB_LEFT;

    return (
        <Animated.View
            className={`absolute top-[122px] ${PLACEMENT[side]}`}
            style={[
                FIGURE_SIZE,
                mirrored ? { transform: MIRROR } : undefined,
                reduced ? undefined : bob,
            ]}
        >
            <Svg {...FIGURE_SIZE} viewBox={FIGURE_VIEWBOX}>
                <G fill={body}>
                    <Circle {...HEAD} />
                    <Path d={TORSO} />
                    {LIMBS.map(({ d, width }) => (
                        <Path
                            key={d}
                            d={d}
                            fill="none"
                            stroke={body}
                            strokeWidth={width}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    ))}
                </G>
                <Path
                    d={TRUNKS}
                    fill={typeof navy === 'string' ? navy : undefined}
                />
                {GLOVES.map(glove => (
                    <Circle key={glove.cx} {...glove} fill={gloves} />
                ))}
            </Svg>
        </Animated.View>
    );
}
