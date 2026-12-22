import { View } from 'react-native';
import Animated, { useReducedMotion } from 'react-native-reanimated';

import { XP_BAR_FILL } from '../config/recap-level-config';

export function RecapXpBar({ percent }: { percent: number }) {
    const reduced = useReducedMotion();
    const width = `${String(percent)}%` as const;
    const from = `${String(XP_BAR_FILL.fromPercent)}%` as const;
    const fill = reduced
        ? { width }
        : {
              width,
              animationName: { from: { width: from }, to: { width } },
              animationDuration: XP_BAR_FILL.durationMs,
              animationDelay: XP_BAR_FILL.delayMs,
              animationTimingFunction: XP_BAR_FILL.timing,
              animationFillMode: 'both' as const,
          };

    return (
        <View
            role="progressbar"
            aria-label="XP toward the next level"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(percent)}
            className="bg-background h-2.5 w-full overflow-hidden rounded-full"
        >
            <Animated.View
                className="bg-primary h-full rounded-full"
                style={fill}
            />
        </View>
    );
}
