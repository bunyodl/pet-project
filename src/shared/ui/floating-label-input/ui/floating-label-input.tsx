import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { useFloatingLabel } from '@/shared/ui/floating-label-input/lib/hooks/use-floating-label';
import { FloatingLabel } from '@/shared/ui/floating-label-input/ui/floating-label';
import { Input, type InputProps } from '@/shared/ui/input';

type FloatingLabelInputProps = Omit<InputProps, 'placeholder'> & {
    label: string;
    containerClassName?: string;
};

function FloatingLabelInput({
    label,
    containerClassName,
    className,
    value,
    onFocus,
    onBlur,
    ...props
}: FloatingLabelInputProps) {
    const { isFloating, isFocused, setFocused } = useFloatingLabel(value);

    return (
        <View className={cn('relative', containerClassName)}>
            <Input
                aria-label={label}
                {...props}
                value={value}
                onFocus={e => {
                    setFocused(true);
                    onFocus?.(e);
                }}
                onBlur={e => {
                    setFocused(false);
                    onBlur?.(e);
                }}
                className={cn(
                    'bg-background h-14 rounded-[12px] px-6 text-[14px] leading-[20px] font-medium tracking-[0.28px]',
                    className,
                )}
            />
            <FloatingLabel
                label={label}
                isFloating={isFloating}
                isFocused={isFocused}
                hasError={props['aria-invalid'] === true}
            />
        </View>
    );
}

export type { FloatingLabelInputProps };
export { FloatingLabelInput };
