import { Check } from 'lucide-react-native';
import type { ReactNode } from 'react';
import { Pressable, View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Icon } from '@/shared/ui/icon';
import { Text } from '@/shared/ui/text';

type CheckboxProps = {
    checked: boolean;
    onCheckedChange: (checked: boolean) => void;
    label: ReactNode;
    disabled?: boolean;
    className?: string;
    labelClassName?: string;
};

function Checkbox({
    checked,
    onCheckedChange,
    label,
    disabled,
    className,
    labelClassName,
}: CheckboxProps) {
    return (
        <Pressable
            role="checkbox"
            aria-checked={checked}
            aria-label={typeof label === 'string' ? label : undefined}
            disabled={disabled}
            onPress={() => onCheckedChange(!checked)}
            className={cn(
                'min-h-11 flex-row items-center gap-3 disabled:opacity-50',
                className,
            )}
        >
            <View
                aria-hidden
                className={cn(
                    'border-control-off size-6 items-center justify-center rounded-[7px] border-2',
                    checked && 'border-primary bg-primary',
                )}
            >
                {checked ? (
                    <Icon
                        as={Check}
                        strokeWidth={3}
                        className="text-on-dark size-4"
                    />
                ) : null}
            </View>
            <Text
                className={cn(
                    'text-body text-foreground flex-1 font-medium',
                    labelClassName,
                )}
            >
                {label}
            </Text>
        </Pressable>
    );
}

export type { CheckboxProps };
export { Checkbox };
