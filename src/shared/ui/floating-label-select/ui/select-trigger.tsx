import { ChevronDown, X } from 'lucide-react-native';
import { type ComponentProps, type Ref, useEffect } from 'react';
import { Pressable, type View } from 'react-native';
import Animated, {
    Easing,
    interpolate,
    ReduceMotion,
    useAnimatedStyle,
    useSharedValue,
    withTiming,
} from 'react-native-reanimated';

import { cn } from '@/shared/lib/class-names/cn';
import { Icon } from '@/shared/ui/icon';
import { Text } from '@/shared/ui/text';

type SelectTriggerProps = ComponentProps<typeof Pressable> & {
    ref?: Ref<View>;
    label: string;
    placeholder: string;
    selectedOptionLabel?: string;
    open: boolean;
    disabled?: boolean;
    hasError?: boolean;
    className?: string;
    showClearButton?: boolean;
    onClear?: () => void;
};

// Field height 56 minus line height 20, halved: web's centred
// `top-1/2 -translate-y-1/2`; floating is web's `-top-1.5`.
const CENTER_TOP = 18;
const FLOATING_TOP = -6;

// Web's `transition-all duration-200 ease-in-out` on the label and chevron.
function useProgress(on: boolean) {
    const progress = useSharedValue(on ? 1 : 0);
    useEffect(() => {
        progress.set(
            withTiming(on ? 1 : 0, {
                duration: 200,
                easing: Easing.inOut(Easing.ease),
                reduceMotion: ReduceMotion.System,
            }),
        );
    }, [on, progress]);
    return progress;
}

export function SelectTrigger({
    label,
    placeholder,
    selectedOptionLabel,
    open,
    disabled = false,
    hasError = false,
    className,
    showClearButton = false,
    onClear,
    ...props
}: SelectTriggerProps) {
    const isFloating = open || selectedOptionLabel !== undefined;
    const chevron = useProgress(open);
    const float = useProgress(isFloating);
    const chevronStyle = useAnimatedStyle(() => ({
        transform: [{ rotate: `${chevron.get() * 180}deg` }],
    }));
    const labelStyle = useAnimatedStyle(() => {
        const p = float.get();
        return {
            top: interpolate(p, [0, 1], [CENTER_TOP, FLOATING_TOP]),
            fontSize: interpolate(p, [0, 1], [14, 12]),
            lineHeight: interpolate(p, [0, 1], [20, 16]),
            letterSpacing: interpolate(p, [0, 1], [0.28, 0]),
        };
    });

    // Disabled also with the clear button, so it never opens the panel; the
    // X inside still takes its own presses.
    return (
        <>
            <Pressable
                {...props}
                role="combobox"
                disabled={disabled || showClearButton}
                aria-disabled={disabled && !showClearButton}
                aria-expanded={open}
                aria-label={label}
                className={cn(
                    'border-input bg-background h-14 w-full flex-row items-center justify-between rounded-[12px] border px-6',
                    open && 'border-ring',
                    hasError && 'border-destructive',
                    (disabled || showClearButton) && 'opacity-60',
                    className,
                )}
            >
                <Text
                    numberOfLines={1}
                    className="shrink text-[14px] leading-[20px] font-medium tracking-[0.28px]"
                >
                    {selectedOptionLabel ?? placeholder}
                </Text>
                {showClearButton ? (
                    <Pressable
                        role="button"
                        aria-label="Clear selection"
                        hitSlop={12}
                        onPress={onClear}
                        className="shrink-0 active:opacity-70"
                    >
                        <Icon as={X} className="size-5" />
                    </Pressable>
                ) : (
                    <Animated.View style={chevronStyle} className="shrink-0">
                        <Icon as={ChevronDown} className="size-5" />
                    </Animated.View>
                )}
            </Pressable>
            {/* Unlike the input's label, `bg-background px-1` stays on at
                rest, so the label covers the placeholder as on web. */}
            <Animated.Text
                pointerEvents="none"
                numberOfLines={1}
                style={labelStyle}
                className={cn(
                    'bg-background absolute left-6 z-10 px-1',
                    isFloating ? 'font-normal' : 'font-medium',
                    hasError
                        ? 'text-destructive'
                        : open
                          ? 'text-primary'
                          : 'text-dust',
                )}
            >
                {label}
            </Animated.Text>
        </>
    );
}
