import type { Control } from 'react-hook-form';
import { View } from 'react-native';

import { FormField, toTextInputProps } from '@/shared/ui/form';
import { TextField } from '@/shared/ui/text-field';

import type { SignUpFormData } from '../model/schemas/sign-up-form.schema';
import { EmailTakenLink } from './email-taken-link';

interface SignUpEmailFieldProps {
    control: Control<SignUpFormData>;
    emailTaken: boolean;
    redirectTo: string;
    onSubmitEditing: () => void;
}

export function SignUpEmailField({
    control,
    emailTaken,
    redirectTo,
    onSubmitEditing,
}: SignUpEmailFieldProps) {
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
                        returnKeyType="next"
                        submitBehavior="submit"
                        onSubmitEditing={onSubmitEditing}
                        error={fieldState.error?.message}
                        {...toTextInputProps(field)}
                    />
                    {emailTaken ? <EmailTakenLink redirectTo={redirectTo} /> : null}
                </View>
            )}
        />
    );
}
