import type { Control } from 'react-hook-form';

import { FormField, toTextInputProps } from '@/shared/ui/form';
import { TextField } from '@/shared/ui/text-field';

import type { SignUpFormData } from '../model/schemas/sign-up-form.schema';

interface SignUpNameFieldProps {
    control: Control<SignUpFormData>;
    onSubmitEditing: () => void;
}

export function SignUpNameField({ control, onSubmitEditing }: SignUpNameFieldProps) {
    return (
        <FormField
            control={control}
            name="name"
            render={({ field, fieldState }) => (
                <TextField
                    label="Name"
                    autoComplete="name"
                    textContentType="name"
                    autoCapitalize="words"
                    returnKeyType="next"
                    submitBehavior="submit"
                    onSubmitEditing={onSubmitEditing}
                    error={fieldState.error?.message}
                    {...toTextInputProps(field)}
                />
            )}
        />
    );
}
