import { useEffect, useEffectEvent } from 'react';
import { View } from 'react-native';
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

interface StoryFillProps {
    paused: boolean;
    onFinish: () => void;
}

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

interface StoryProgressProps {
    count: number;
    index: number;
    paused?: boolean;
    onFinish: () => void;
    className?: string;
}

function StoryProgress({ count, index, paused = false, onFinish, className }: StoryProgressProps) {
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
                    {i < index ? <View className="bg-on-dark h-full w-full" /> : null}
                    {i === index ? <StoryFill paused={paused} onFinish={onFinish} /> : null}
                </View>
            ))}
        </View>
    );
}

export type { StoryProgressProps };
export { StoryProgress };
