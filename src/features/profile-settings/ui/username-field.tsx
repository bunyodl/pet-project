import { useFormContext } from 'react-hook-form';

import { FormField } from '@/shared/ui/form';
import { TextField } from '@/shared/ui/text-field';

import { USERNAME_TAKEN_MESSAGE } from '../lib/update-profile-error';
import type { UsernameStatus } from '../model/hooks/use-username-availability';
import type { ProfileSettingsFormData } from '../model/schemas/profile-settings.schema';
import { UsernameStatusIcon } from './username-status-icon';

type UsernameFieldProps = {
    status: UsernameStatus;
    disabled: boolean;
    onLeave: () => void;
};

export function UsernameField({
    status,
    disabled,
    onLeave,
}: UsernameFieldProps) {
    const { control } = useFormContext<ProfileSettingsFormData>();
    const showsIcon = status === 'checking' || status === 'available';

    return (
        <FormField
            control={control}
            name="username"
            render={({ field, fieldState }) => (
                <TextField
                    label="Username"
                    containerClassName="gap-2"
                    labelClassName="leading-[1.2]"
                    autoCapitalize="none"
                    autoComplete="username"
                    autoCorrect={false}
                    disabled={disabled}
                    trailing={
                        showsIcon ? (
                            <UsernameStatusIcon status={status} />
                        ) : null
                    }
                    help={
                        status === 'available'
                            ? 'That username is available.'
                            : undefined
                    }
                    error={
                        fieldState.error?.message ??
                        (status === 'taken'
                            ? USERNAME_TAKEN_MESSAGE
                            : undefined)
                    }
                    value={field.value}
                    onChangeText={field.onChange}
                    onBlur={() => {
                        field.onBlur();
                        onLeave();
                    }}
                />
            )}
        />
    );
}
