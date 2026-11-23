import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { useFloatingLabel } from '@/shared/ui/floating-label-input/lib/hooks/use-floating-label';
import { FloatingLabel } from '@/shared/ui/floating-label-input/ui/floating-label';
import { Textarea, type TextareaProps } from '@/shared/ui/textarea';

type FloatingLabelTextareaProps = Omit<TextareaProps, 'placeholder'> & {
    label: string;
    containerClassName?: string;
};

function FloatingLabelTextarea({
    label,
    containerClassName,
    className,
    value,
    onFocus,
    onBlur,
    ...props
}: FloatingLabelTextareaProps) {
    const { isFloating, isFocused, setFocused } = useFloatingLabel(value);

    return (
        <View className={cn('relative', containerClassName)}>
            <Textarea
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
                    'bg-background min-h-[129px] rounded-[12px] px-6 py-4 text-[14px] leading-[20px] font-medium tracking-[0.28px]',
                    className,
                )}
            />
            <FloatingLabel
                label={label}
                isFloating={isFloating}
                notFloatingPosition="top"
                isFocused={isFocused}
                hasError={props['aria-invalid'] === true}
            />
        </View>
    );
}

export type { FloatingLabelTextareaProps };
export { FloatingLabelTextarea };
