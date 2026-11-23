import type { ReactNode } from 'react';
import { View } from 'react-native';

import { Input, type InputProps } from '@/shared/ui/input';
import { Label } from '@/shared/ui/label';
import { Text } from '@/shared/ui/text';

type SignInFieldProps = Omit<InputProps, 'aria-invalid' | 'aria-label'> & {
    label: string;
    error?: string;
    invalid?: boolean;
    labelAction?: ReactNode;
    trailing?: ReactNode;
};

export function SignInField({
    label,
    error,
    invalid = false,
    labelAction,
    trailing,
    ...inputProps
}: SignInFieldProps) {
    return (
        <View className="gap-2">
            <View className="flex-row items-center justify-between">
                <Label textClassName="text-body-sm text-foreground leading-[1.21] font-medium">
                    {label}
                </Label>
                {labelAction}
            </View>
            <View className="relative">
                <Input
                    aria-label={label}
                    aria-invalid={invalid || error !== undefined}
                    {...inputProps}
                />
                {trailing}
            </View>
            {error === undefined ? null : (
                <Text role="alert" className="text-caption text-loss">
                    {error}
                </Text>
            )}
        </View>
    );
}
