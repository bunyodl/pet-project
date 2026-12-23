import { Pressable, View } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';

import { easing } from '@/shared/config/motion';
import { useLoopAnimation } from '@/shared/hooks/use-loop-animation';
import type { FocusTarget } from '@/shared/ui/overlay-layer';
import { Text } from '@/shared/ui/text';

import { NUDGE_HALF_MS, NUDGE_OFFSET } from '../config/live-banner';

interface LiveBannerRowProps {
    round: number;
    countdown: string;
    className?: string;
    onPress: () => void;
    ref?: FocusTarget;
}

export function LiveBannerRow({ round, countdown, className, onPress, ref }: LiveBannerRowProps) {
    const offset = useLoopAnimation({
        from: 0,
        to: NUDGE_OFFSET,
        duration: NUDGE_HALF_MS,
        easing: easing.pulse,
    });
    const nudge = useAnimatedStyle(() => ({
        transform: [{ translateY: offset.get() }],
    }));
    const hint = `Score it before Round ${round + 1} starts · ${countdown}`;

    return (
        <Animated.View style={nudge} className={className}>
            <Pressable
                ref={ref}
                role="link"
                aria-label={`Round ${round} just ended. ${hint}. Score`}
                onPress={onPress}
                className="greyball-border bg-primary flex-row items-center gap-3.5 p-4 active:opacity-90"
            >
                <View className="bg-on-dark/18 size-11 items-center justify-center rounded-full">
                    <Text className="text-card-title font-display text-on-dark">{`R${round}`}</Text>
                </View>
                <View className="flex-1 gap-0.5">
                    <Text className="text-body-lg text-on-dark font-semibold">
                        {`Round ${round} just ended`}
                    </Text>
                    <Text className="text-caption text-on-dark/85">{hint}</Text>
                </View>
                <Text className="text-body text-on-dark font-bold">Score</Text>
            </Pressable>
        </Animated.View>
    );
}
