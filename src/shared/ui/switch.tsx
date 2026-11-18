import * as SwitchPrimitive from '@rn-primitives/switch';
import { Pressable } from 'react-native';
import Animated, {
    useAnimatedStyle,
    withTiming,
} from 'react-native-reanimated';

import { cn } from '@/shared/utils/cn';

type SwitchProps = {
    checked: boolean;
    onCheckedChange: (checked: boolean) => void;
    disabled?: boolean;
    className?: string;
    'aria-label'?: string;
    nativeID?: string;
};

// The track is 18.4 pt high: 13 + 6 reach the 44 pt touch area.
const HIT_SLOP = { top: 13, bottom: 13, left: 6, right: 6 };
// Thumb travel: web `calc(100% - 2px)` of a 16 pt thumb.
const THUMB_TRAVEL = 14;

function Switch({
    checked,
    onCheckedChange,
    disabled,
    className,
    ...props
}: SwitchProps) {
    const thumbStyle = useAnimatedStyle(() => ({
        transform: [
            {
                translateX: withTiming(checked ? THUMB_TRAVEL : 0, {
                    duration: 150,
                }),
            },
        ],
    }));
    const state = checked ? 'checked' : 'unchecked';

    return (
        <SwitchPrimitive.Root
            asChild
            checked={checked}
            onCheckedChange={onCheckedChange}
            disabled={disabled}
        >
            <Pressable
                hitSlop={HIT_SLOP}
                data-state={state}
                className={cn(
                    'data-[state=checked]:bg-primary data-[state=unchecked]:bg-input h-[1.15rem] w-8 shrink-0 flex-row items-center rounded-full border border-transparent shadow-xs disabled:opacity-50',
                    className,
                )}
                {...props}
            >
                <Animated.View
                    data-state={state}
                    className="bg-background size-4 rounded-full"
                    style={thumbStyle}
                />
            </Pressable>
        </SwitchPrimitive.Root>
    );
}

export type { SwitchProps };
export { Switch };
