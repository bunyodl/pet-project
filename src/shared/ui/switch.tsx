import * as SwitchPrimitive from '@rn-primitives/switch';
import { Pressable, View } from 'react-native';
import Animated, { ReduceMotion, useAnimatedStyle, withTiming } from 'react-native-reanimated';

import { HIT_SLOP_TO_44PT, KNOB_TRAVEL } from '@/shared/config/kit/switch';
import { easing, motion } from '@/shared/config/motion';
import { cn } from '@/shared/lib/class-names/cn';
import { Text } from '@/shared/ui/text';

interface SwitchProps {
    checked: boolean;
    onCheckedChange: (checked: boolean) => void;
    disabled?: boolean;
    label?: string;
    caption?: string;
    className?: string;
    'aria-label'?: string;
    nativeID?: string;
}

function Switch({
    checked,
    onCheckedChange,
    disabled,
    label,
    caption,
    className,
    'aria-label': ariaLabel,
    ...props
}: SwitchProps) {
    const knobStyle = useAnimatedStyle(() => ({
        transform: [
            {
                translateX: withTiming(checked ? KNOB_TRAVEL : 0, {
                    duration: motion.switchKnob,
                    easing: easing.switchKnob,
                    reduceMotion: ReduceMotion.System,
                }),
            },
        ],
    }));
    const state = checked ? 'checked' : 'unchecked';

    const track = (
        <SwitchPrimitive.Root
            asChild
            checked={checked}
            onCheckedChange={onCheckedChange}
            disabled={disabled}
        >
            <Pressable
                hitSlop={HIT_SLOP_TO_44PT}
                data-state={state}
                aria-label={ariaLabel ?? label}
                className={cn(
                    'data-[state=checked]:bg-primary data-[state=unchecked]:bg-switch-off rounded-pill h-7.75 w-12.75 shrink-0 justify-center p-0.5 disabled:opacity-50',
                    label === undefined && className,
                )}
                {...props}
            >
                <Animated.View
                    data-state={state}
                    className="bg-background shadow-knob rounded-pill size-6.75"
                    style={knobStyle}
                />
            </Pressable>
        </SwitchPrimitive.Root>
    );

    if (label === undefined) {
        return track;
    }

    return (
        <View className={cn('min-h-11 flex-row items-center justify-between gap-3', className)}>
            <View className="flex-1 gap-0.5">
                <Text className="text-body text-foreground font-medium">{label}</Text>
                {caption !== undefined ? (
                    <Text className="text-caption text-text-muted">{caption}</Text>
                ) : null}
            </View>
            {track}
        </View>
    );
}

export type { SwitchProps };
export { Switch };
