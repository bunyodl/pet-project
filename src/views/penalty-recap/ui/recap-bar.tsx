import { View } from 'react-native';
import Animated, { useReducedMotion } from 'react-native-reanimated';

import { BAR_FILL } from '../config/recap-motion';

interface RecapBarProps {
    fromPercent: number;
    toPercent: number;
}

export function RecapBar({ fromPercent, toPercent }: RecapBarProps) {
    const reduced = useReducedMotion();
    const width = `${String(toPercent)}%` as const;
    const from = `${String(fromPercent)}%` as const;

    return (
        <View
            role="progressbar"
            aria-label="XP toward the next level"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(toPercent)}
            className="bg-background h-2.5 w-full overflow-hidden rounded-full"
        >
            <Animated.View
                className="bg-primary h-full rounded-full"
                style={
                    reduced
                        ? { width }
                        : {
                              width,
                              animationName: {
                                  from: { width: from },
                                  to: { width },
                              },
                              animationDuration: BAR_FILL.durationMs,
                              animationDelay: BAR_FILL.delayMs,
                              animationTimingFunction: BAR_FILL.timing,
                              animationFillMode: 'both',
                          }
                }
            />
        </View>
    );
}
