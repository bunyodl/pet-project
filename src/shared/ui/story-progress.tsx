import { type ReactNode, useEffect, useEffectEvent, useState } from 'react';
import { type LayoutChangeEvent, View } from 'react-native';
import {
    GestureDetector,
    useExclusiveGestures,
    useLongPressGesture,
    useTapGesture,
} from 'react-native-gesture-handler';
import Animated, {
    cancelAnimation,
    ReduceMotion,
    useAnimatedStyle,
    useSharedValue,
    withTiming,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

import { easing, motion } from '@/shared/config/motion';
import { cn } from '@/shared/lib/class-names/cn';

const BACK_ZONE = 0.3;
const HOLD_MS = 250;

type StoryFillProps = {
    paused: boolean;
    onFinish: () => void;
};

function StoryFill({ paused, onFinish }: StoryFillProps) {
    const progress = useSharedValue(0);
    const finish = useEffectEvent(onFinish);

    useEffect(() => {
        if (paused) {
            cancelAnimation(progress);
            return;
        }
        progress.value = withTiming(
            1,
            {
                duration: motion.story * (1 - progress.value),
                easing: easing.story,
                reduceMotion: ReduceMotion.Never,
            },
            done => {
                if (done) {
                    scheduleOnRN(finish);
                }
            },
        );
    }, [paused, progress]);

    const style = useAnimatedStyle(() => ({
        width: `${progress.value * 100}%`,
    }));

    return <Animated.View className="bg-on-dark h-full" style={style} />;
}

type StoryProgressProps = {
    count: number;
    index: number;
    paused?: boolean;
    onFinish: () => void;
    className?: string;
};

function StoryProgress({
    count,
    index,
    paused = false,
    onFinish,
    className,
}: StoryProgressProps) {
    const slides = Array.from({ length: count }, (_, i) => `slide-${i}`);

    return (
        <View
            accessible
            role="progressbar"
            aria-label={`Slide ${index + 1} of ${count}`}
            aria-valuenow={index + 1}
            aria-valuemin={1}
            aria-valuemax={count}
            className={cn('flex-row gap-1', className)}
        >
            {slides.map((id, i) => (
                <View
                    key={id}
                    className="bg-on-dark-track h-0.75 flex-1 overflow-hidden rounded-xs"
                >
                    {i < index ? (
                        <View className="bg-on-dark h-full w-full" />
                    ) : null}
                    {i === index ? (
                        <StoryFill paused={paused} onFinish={onFinish} />
                    ) : null}
                </View>
            ))}
        </View>
    );
}

type StoryTapZonesProps = {
    onNext: () => void;
    onBack: () => void;
    onHold: () => void;
    onRelease: () => void;
    children: ReactNode;
    className?: string;
};

function StoryTapZones({
    onNext,
    onBack,
    onHold,
    onRelease,
    children,
    className,
}: StoryTapZonesProps) {
    const [width, setWidth] = useState(0);
    const tap = useTapGesture({
        runOnJS: true,
        onActivate: event => {
            if (event.x < width * BACK_ZONE) {
                onBack();
            } else {
                onNext();
            }
        },
    });
    const hold = useLongPressGesture({
        runOnJS: true,
        minDuration: HOLD_MS,
        onActivate: onHold,
        onDeactivate: onRelease,
    });
    const gesture = useExclusiveGestures(hold, tap);

    return (
        <GestureDetector gesture={gesture}>
            <View
                className={className}
                onLayout={(event: LayoutChangeEvent) =>
                    setWidth(event.nativeEvent.layout.width)
                }
            >
                {children}
            </View>
        </GestureDetector>
    );
}

export type { StoryProgressProps, StoryTapZonesProps };
export { StoryProgress, StoryTapZones };
