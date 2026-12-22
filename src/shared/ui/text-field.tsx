import * as React from 'react';
import type { TextInput } from 'react-native';
import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Input, type InputProps } from '@/shared/ui/input';
import { Label } from '@/shared/ui/label';
import { PasswordToggle } from '@/shared/ui/password-toggle';
import { Text } from '@/shared/ui/text';

const CLIP_AUTOFILL_FILL_TO_RADIUS = 'overflow-hidden';
const PASSWORD_INPUT_DEFAULTS = {
    autoCapitalize: 'none',
    autoCorrect: false,
} as const;

type TextFieldProps = Omit<InputProps, 'aria-invalid'> & {
    label: string;
    help?: string;
    error?: string;
    invalid?: boolean;
    password?: boolean;
    labelAction?: React.ReactNode;
    trailing?: React.ReactNode;
    containerClassName?: string;
    labelClassName?: string;
};

function TextField({
    label,
    help,
    error,
    invalid,
    password,
    labelAction,
    trailing,
    containerClassName,
    labelClassName,
    className,
    ...props
}: TextFieldProps) {
    const inputRef = React.useRef<React.ComponentRef<typeof TextInput>>(null);
    const [shown, setShown] = React.useState(false);
    const hasValue = (props.value ?? '').length > 0;
    if (shown && !hasValue) {
        setShown(false);
    }

    return (
        <View className={cn('gap-1.5', containerClassName)}>
            <View className="flex-row items-center justify-between">
                <Label
                    textClassName={cn(
                        'text-body-sm text-foreground font-medium',
                        labelClassName,
                    )}
                    onPress={() => inputRef.current?.focus()}
                >
                    {label}
                </Label>
                {labelAction}
            </View>
            <View className="relative">
                <Input
                    ref={inputRef}
                    aria-label={label}
                    aria-invalid={invalid === true || error !== undefined}
                    {...(password ? PASSWORD_INPUT_DEFAULTS : undefined)}
                    secureTextEntry={password && !shown}
                    className={cn(
                        (password || trailing) && 'pr-13',
                        password && CLIP_AUTOFILL_FILL_TO_RADIUS,
                        className,
                    )}
                    {...props}
                />
                {password && hasValue ? (
                    <PasswordToggle
                        shown={shown}
                        onToggle={() => setShown(value => !value)}
                    />
                ) : null}
                {trailing ? (
                    <View className="absolute top-1 right-1">{trailing}</View>
                ) : null}
            </View>
            {error !== undefined ? (
                <Text role="alert" className="text-caption text-loss">
                    {error}
                </Text>
            ) : help !== undefined ? (
                <Text className="text-caption text-text-muted">{help}</Text>
            ) : null}
        </View>
    );
}

export type { TextFieldProps };
export { TextField };
