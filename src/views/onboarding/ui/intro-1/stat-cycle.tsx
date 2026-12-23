import Animated, { useReducedMotion } from 'react-native-reanimated';

import {
    STAT_CYCLE,
    STAT_DELAY_MS,
    STAT_LINES,
    STAT_STEP_MS,
} from '@/views/onboarding/config/intro-1/intro-1-motion';

import { Text } from '@/shared/ui/text';

export function StatCycle() {
    const reduced = useReducedMotion();
    if (reduced) {
        return null;
    }

    return (
        <Animated.View aria-hidden className="absolute inset-x-0 top-[150px] h-12">
            {STAT_LINES.map((line, index) => (
                <Animated.View
                    key={line}
                    className="absolute inset-x-0 items-center"
                    style={[
                        { opacity: 0 },
                        {
                            ...STAT_CYCLE,
                            animationDelay: STAT_DELAY_MS + index * STAT_STEP_MS,
                        },
                    ]}
                >
                    <Text className="font-display text-on-dark text-[34px] tracking-[-0.8px]">
                        {line}
                    </Text>
                </Animated.View>
            ))}
        </Animated.View>
    );
}
