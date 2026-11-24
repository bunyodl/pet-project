import { useFormContext } from 'react-hook-form';

import { FormField } from '@/shared/ui/form';
import { TextField } from '@/shared/ui/text-field';

import type { ProfileSettingsFormData } from '../model/schemas/profile-settings.schema';

type ProfileTextFieldProps = {
    name: 'name' | 'city';
    label: string;
    disabled: boolean;
    autoComplete?: 'name';
};

export function ProfileTextField({
    name,
    label,
    disabled,
    autoComplete,
}: ProfileTextFieldProps) {
    const { control } = useFormContext<ProfileSettingsFormData>();

    return (
        <FormField
            control={control}
            name={name}
            render={({ field, fieldState }) => (
                <TextField
                    label={label}
                    containerClassName="gap-2"
                    labelClassName="leading-[1.2]"
                    autoCapitalize="words"
                    autoComplete={autoComplete}
                    disabled={disabled}
                    error={fieldState.error?.message}
                    value={field.value}
                    onChangeText={field.onChange}
                    onBlur={field.onBlur}
                />
            )}
        />
    );
}
