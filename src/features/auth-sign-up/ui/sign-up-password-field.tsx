import type { Control } from 'react-hook-form';
import { View } from 'react-native';

import { FormField } from '@/shared/ui/form';
import { TextField } from '@/shared/ui/text-field';

import type { SignUpFormData } from '../model/schemas/sign-up-form.schema';
import { PasswordStrength } from './password-strength';
import { toFieldProps } from './to-field-props';

interface SignUpPasswordFieldProps {
    control: Control<SignUpFormData>;
    password: string;
    onSubmit: () => void;
}

export function SignUpPasswordField({ control, password, onSubmit }: SignUpPasswordFieldProps) {
    return (
        <FormField
            control={control}
            name="password"
            render={({ field, fieldState }) => (
                <View className="gap-2">
                    <TextField
                        label="Password"
                        password
                        autoComplete="new-password"
                        textContentType="newPassword"
                        returnKeyType="go"
                        onSubmitEditing={onSubmit}
                        error={fieldState.error?.message}
                        {...toFieldProps(field)}
                    />
                    <PasswordStrength password={password} />
                </View>
            )}
        />
    );
}
