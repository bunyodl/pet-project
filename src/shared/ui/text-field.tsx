import { Eye, EyeOff } from 'lucide-react-native';
import * as React from 'react';
import type { TextInput } from 'react-native';
import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { IconButton } from '@/shared/ui/icon-button';
import { Input, type InputProps } from '@/shared/ui/input';
import { Label } from '@/shared/ui/label';
import { Text } from '@/shared/ui/text';

type TextFieldProps = Omit<InputProps, 'aria-invalid' | 'secureTextEntry'> & {
    label: string;
    help?: string;
    error?: string;
    password?: boolean;
    containerClassName?: string;
};

function TextField({
    label,
    help,
    error,
    password,
    containerClassName,
    className,
    ...props
}: TextFieldProps) {
    const inputRef = React.useRef<React.ComponentRef<typeof TextInput>>(null);
    const [shown, setShown] = React.useState(false);

    return (
        <View className={cn('gap-1.5', containerClassName)}>
            <Label
                textClassName="text-body-sm text-foreground font-medium"
                onPress={() => inputRef.current?.focus()}
            >
                {label}
            </Label>
            <View className="relative">
                <Input
                    ref={inputRef}
                    aria-label={label}
                    aria-invalid={error !== undefined}
                    secureTextEntry={password && !shown}
                    autoCapitalize={password ? 'none' : props.autoCapitalize}
                    autoCorrect={password ? false : props.autoCorrect}
                    className={cn(password && 'pr-13', className)}
                    {...props}
                />
                {password ? (
                    <IconButton
                        icon={shown ? EyeOff : Eye}
                        label={shown ? 'Hide password' : 'Show password'}
                        onPress={() => setShown(value => !value)}
                        className="absolute top-1 right-1 border-0"
                    />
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
