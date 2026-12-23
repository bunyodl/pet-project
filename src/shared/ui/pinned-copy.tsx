import type * as React from 'react';
import { View } from 'react-native';
import Animated, { type SharedValue, useAnimatedStyle } from 'react-native-reanimated';

interface PinnedCopyProps {
    children: React.ReactNode;
    scrolled?: React.ReactNode;
    frame: { left: number; top: number };
    progress: SharedValue<number>;
}

function PinnedCopy({ children, scrolled, frame, progress }: PinnedCopyProps) {
    const restingStyle = useAnimatedStyle(() => ({ opacity: 1 - progress.get() }));
    const scrolledStyle = useAnimatedStyle(() => ({ opacity: progress.get() }));

    return (
        <View className="absolute" style={frame}>
            <Animated.View style={restingStyle}>{children}</Animated.View>
            {scrolled === undefined ? null : (
                <Animated.View
                    aria-hidden
                    pointerEvents="none"
                    className="absolute inset-y-0 left-0 justify-center"
                    style={scrolledStyle}
                >
                    {scrolled}
                </Animated.View>
            )}
        </View>
    );
}

export type { PinnedCopyProps };
export { PinnedCopy };
