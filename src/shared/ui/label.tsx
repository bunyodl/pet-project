import * as LabelPrimitive from '@rn-primitives/label';

import { cn } from '@/shared/lib/class-names/cn';

type LabelProps = React.ComponentProps<typeof LabelPrimitive.Text> & {
    className?: string;
    textClassName?: string;
};

// The container is pressable on native: `onPress` usually focuses the input.
function Label({
    className,
    textClassName,
    nativeID,
    onPress,
    onLongPress,
    onPressIn,
    onPressOut,
    disabled,
    ...props
}: LabelProps) {
    return (
        <LabelPrimitive.Root
            nativeID={nativeID}
            className={cn(
                'flex-row items-center gap-2',
                disabled && 'opacity-50',
                className,
            )}
            onPress={onPress}
            onLongPress={onLongPress}
            onPressIn={onPressIn}
            onPressOut={onPressOut}
            disabled={disabled}
        >
            <LabelPrimitive.Text
                className={cn(
                    'text-foreground text-sm leading-none font-medium',
                    textClassName,
                )}
                {...props}
            />
        </LabelPrimitive.Root>
    );
}

export type { LabelProps };
export { Label };
