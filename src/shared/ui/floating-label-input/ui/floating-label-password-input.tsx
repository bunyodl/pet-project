import { Eye, EyeOff } from 'lucide-react-native';
import { useState } from 'react';
import { View } from 'react-native';

import { usePasswordValidation } from '@/shared/hooks/use-password-validation';
import { cn } from '@/shared/lib/class-names/cn';
import { Button } from '@/shared/ui/button';
import { useFloatingLabel } from '@/shared/ui/floating-label-input/lib/hooks/use-floating-label';
import { FloatingLabel } from '@/shared/ui/floating-label-input/ui/floating-label';
import { Icon } from '@/shared/ui/icon';
import { Input, type InputProps } from '@/shared/ui/input';
import { PasswordRequirementsPopup } from '@/shared/ui/password-requirements';

type FloatingLabelPasswordInputProps = Omit<
    InputProps,
    'placeholder' | 'secureTextEntry'
> & {
    label: string;
    containerClassName?: string;
    showPasswordRequirements?: boolean;
};

function FloatingLabelPasswordInput({
    label,
    containerClassName,
    className,
    value = '',
    onFocus,
    onBlur,
    showPasswordRequirements = true,
    ...props
}: FloatingLabelPasswordInputProps) {
    const { isFloating, isFocused, setFocused } = useFloatingLabel(value);
    const [showPassword, setShowPassword] = useState(false);
    const { allRulesValid } = usePasswordValidation(value);
    const hasError = props['aria-invalid'] === true;

    return (
        <View className={cn('relative', containerClassName)}>
            <Input
                aria-label={label}
                autoCapitalize="none"
                autoCorrect={false}
                {...props}
                value={value}
                secureTextEntry={!showPassword}
                onFocus={e => {
                    setFocused(true);
                    onFocus?.(e);
                }}
                onBlur={e => {
                    setFocused(false);
                    onBlur?.(e);
                }}
                className={cn(
                    'bg-background h-14 rounded-[12px] pr-14 pl-6 text-[14px] leading-[20px] font-medium tracking-[0.28px]',
                    className,
                )}
            />
            <FloatingLabel
                label={label}
                isFloating={isFloating}
                isFocused={isFocused}
                hasError={hasError}
            />
            <Button
                variant="ghost"
                size="icon-sm"
                hitSlop={10}
                onPress={() => setShowPassword(shown => !shown)}
                className="absolute top-4 right-4 size-6 p-0"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
                <Icon
                    as={showPassword ? Eye : EyeOff}
                    className={cn(
                        'text-dust size-6',
                        isFocused && 'text-primary',
                        hasError && 'text-destructive',
                    )}
                />
            </Button>
            {showPasswordRequirements && (
                <PasswordRequirementsPopup
                    password={value}
                    open={isFocused && value.length > 0 && !allRulesValid}
                />
            )}
        </View>
    );
}

export type { FloatingLabelPasswordInputProps };
export { FloatingLabelPasswordInput };
