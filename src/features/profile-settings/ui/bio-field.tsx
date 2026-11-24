import { useFormContext } from 'react-hook-form';
import { View } from 'react-native';

import { FormField } from '@/shared/ui/form';
import { Text } from '@/shared/ui/text';
import { TextField } from '@/shared/ui/text-field';

import {
    BIO_MAX_LENGTH,
    type ProfileSettingsFormData,
} from '../model/schemas/profile-settings.schema';

export function BioField({ disabled }: { disabled: boolean }) {
    const { control } = useFormContext<ProfileSettingsFormData>();

    return (
        <FormField
            control={control}
            name="bio"
            render={({ field, fieldState }) => (
                <View className="gap-2">
                    <TextField
                        label="About you"
                        containerClassName="gap-2"
                        labelClassName="leading-[1.2]"
                        className="h-25 py-3.5 leading-[1.5]"
                        multiline
                        numberOfLines={3}
                        textAlignVertical="top"
                        maxLength={BIO_MAX_LENGTH}
                        disabled={disabled}
                        error={fieldState.error?.message}
                        value={field.value}
                        onChangeText={field.onChange}
                        onBlur={field.onBlur}
                    />
                    <Text className="text-caption text-text-muted self-end">
                        {`${field.value.length} / ${BIO_MAX_LENGTH}`}
                    </Text>
                </View>
            )}
        />
    );
}
