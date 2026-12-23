import type { Control } from 'react-hook-form';
import { View } from 'react-native';

import { FormField } from '@/shared/ui/form';
import { TextField } from '@/shared/ui/text-field';

import type { SignUpFormData } from '../model/schemas/sign-up-form.schema';
import { EmailTakenLink } from './email-taken-link';
import { toFieldProps } from './to-field-props';

interface SignUpEmailFieldProps {
    control: Control<SignUpFormData>;
    emailTaken: boolean;
    redirectTo: string;
}

export function SignUpEmailField({ control, emailTaken, redirectTo }: SignUpEmailFieldProps) {
    return (
        <FormField
            control={control}
            name="email"
            render={({ field, fieldState }) => (
                <View>
                    <TextField
                        label="Email"
                        autoComplete="email"
                        textContentType="emailAddress"
                        keyboardType="email-address"
                        autoCapitalize="none"
                        autoCorrect={false}
                        error={fieldState.error?.message}
                        {...toFieldProps(field)}
                    />
                    {emailTaken ? <EmailTakenLink redirectTo={redirectTo} /> : null}
                </View>
            )}
        />
    );
}
