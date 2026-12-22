import { View } from 'react-native';
import Animated, { useReducedMotion } from 'react-native-reanimated';

import { XP_BAR_FILL } from '../config/my-predictions-header-config';

type LevelBarProps = {
    percent: number;
    label: string;
};

export function LevelBar({ percent, label }: LevelBarProps) {
    const reduced = useReducedMotion();
    const width = `${String(percent)}%` as const;
    const fill = reduced
        ? { width }
        : {
              width,
              animationName: { from: { width: '0%' }, to: { width } },
              animationDuration: XP_BAR_FILL.durationMs,
              animationDelay: XP_BAR_FILL.delayMs,
              animationTimingFunction: XP_BAR_FILL.timing,
              animationFillMode: 'both' as const,
          };

    return (
        <View
            role="progressbar"
            aria-label={label}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(percent)}
            className="bg-surface h-2.5 w-full overflow-hidden rounded-full"
        >
            <Animated.View
                className="bg-primary h-full rounded-full"
                style={fill}
            />
        </View>
    );
}
