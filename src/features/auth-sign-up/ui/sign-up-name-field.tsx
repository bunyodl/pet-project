import type { Control } from 'react-hook-form';

import { FormField } from '@/shared/ui/form';
import { TextField } from '@/shared/ui/text-field';

import type { SignUpFormData } from '../model/schemas/sign-up-form.schema';
import { toFieldProps } from './to-field-props';

export function SignUpNameField({ control }: { control: Control<SignUpFormData> }) {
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
                    error={fieldState.error?.message}
                    {...toFieldProps(field)}
                />
            )}
        />
    );
}
