import { View } from 'react-native';
import Animated, { useReducedMotion } from 'react-native-reanimated';
import Svg, { Circle } from 'react-native-svg';
import { useCSSVariable } from 'uniwind';

import { Text } from '@/shared/ui/text';

import { COUNT_IN, RING, RING_TURN } from '../config/unlock-motion';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);
const CENTER = RING.size / 2;

function asColor(value: string | number | undefined): string | undefined {
    return typeof value === 'string' ? value : undefined;
}

export function LevelStage({ level }: { level: number }) {
    const reduced = useReducedMotion();
    const track = asColor(useCSSVariable('--color-on-dark-fill'));
    const progress = asColor(useCSSVariable('--color-primary'));

    return (
        <View
            className="items-center justify-center"
            style={{ width: RING.size, height: RING.size }}
        >
            <Svg
                aria-hidden
                width={RING.size}
                height={RING.size}
                style={{ position: 'absolute', transform: RING_TURN }}
            >
                <Circle
                    cx={CENTER}
                    cy={CENTER}
                    r={RING.radius}
                    fill="none"
                    stroke={track}
                    strokeWidth={RING.stroke}
                />
                <AnimatedCircle
                    cx={CENTER}
                    cy={CENTER}
                    r={RING.radius}
                    fill="none"
                    stroke={progress}
                    strokeWidth={RING.stroke}
                    strokeLinecap="round"
                    strokeDasharray={RING.circumference}
                    strokeDashoffset={0}
                    animatedProps={
                        reduced
                            ? undefined
                            : {
                                  animationName: {
                                      from: {
                                          strokeDashoffset: RING.circumference,
                                      },
                                      to: { strokeDashoffset: 0 },
                                  },
                                  animationDuration: RING.drawMs,
                                  animationDelay: RING.delayMs,
                                  animationTimingFunction: 'ease-out',
                                  animationFillMode: 'both',
                              }
                    }
                />
            </Svg>
            <Animated.View
                className="items-center"
                style={reduced ? undefined : COUNT_IN}
            >
                <Text className="text-body-sm text-on-dark-muted font-semibold">
                    LEVEL
                </Text>
                <Text className="font-display text-on-dark text-[84px] leading-none">
                    {String(level)}
                </Text>
            </Animated.View>
        </View>
    );
}
