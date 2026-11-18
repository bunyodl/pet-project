import { useEffect, useState } from 'react';
import { type LayoutChangeEvent, View } from 'react-native';
import Animated, {
    cancelAnimation,
    Easing,
    type SharedValue,
    useAnimatedStyle,
    useSharedValue,
    withRepeat,
    withTiming,
} from 'react-native-reanimated';

import { TypographyH3 } from '@/shared/ui/typography';

// Web: `marquee 20s linear infinite`, translateX(0) → translateX(-50%).
const MARQUEE_DURATION_MS = 20_000;
const MARQUEE_ITEMS = Array.from({ length: 10 }, (_, i) => `item-${i}`);

interface FightweekMarqueeRowProps {
    offset: SharedValue<number>;
    onLayout?: (event: LayoutChangeEvent) => void;
}

function FightweekMarqueeRow({ offset, onLayout }: FightweekMarqueeRowProps) {
    const slide = useAnimatedStyle(() => ({
        transform: [{ translateX: offset.get() }],
    }));

    return (
        <Animated.View
            onLayout={onLayout}
            style={slide}
            className="flex-row items-center gap-[30px]"
        >
            {MARQUEE_ITEMS.map(key => (
                <View key={key} className="flex-row items-center gap-5">
                    <TypographyH3>Fightweek</TypographyH3>
                    <View className="bg-secondary size-1.5 shrink-0 rounded-full" />
                </View>
            ))}
        </Animated.View>
    );
}

/**
 * Animated marquee banner displaying "Fightweek" text.
 * Parent component is responsible for determining visibility.
 */
export function FightweekMarquee() {
    const [rowWidth, setRowWidth] = useState(0);
    const offset = useSharedValue(0);

    useEffect(() => {
        if (rowWidth === 0) return;
        offset.set(0);
        offset.set(
            withRepeat(
                withTiming(-rowWidth / 2, {
                    duration: MARQUEE_DURATION_MS,
                    easing: Easing.linear,
                }),
                -1,
            ),
        );
        return () => cancelAnimation(offset);
    }, [rowWidth, offset]);

    return (
        <View
            accessible
            aria-label="Fightweek"
            className="bg-subtle mb-6 w-full overflow-hidden py-4"
        >
            <View aria-hidden className="flex-row items-center gap-5">
                <FightweekMarqueeRow
                    offset={offset}
                    onLayout={event =>
                        setRowWidth(event.nativeEvent.layout.width)
                    }
                />
                <FightweekMarqueeRow offset={offset} />
            </View>
        </View>
    );
}
