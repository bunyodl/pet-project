import { View } from 'react-native';

import { Form } from '@/shared/ui/form';
import { SettingsFormActions } from '@/shared/ui/settings-form-actions';
import { Text } from '@/shared/ui/text';

import { usePasswordSettingsForm } from '../model/hooks/use-password-settings-form';
import { PasswordField } from './password-field';

export function PasswordSettingsForm() {
    const { form, submitError, onSubmit, handleCancel, isPending } =
        usePasswordSettingsForm();
    const submit = form.handleSubmit(onSubmit);

    return (
        <Form {...form}>
            <View className="flex-col gap-5">
                <PasswordField
                    control={form.control}
                    name="currentPassword"
                    label="Current password"
                    isCurrent
                    disabled={isPending}
                    onNext={() => form.setFocus('newPassword')}
                />

                <View className="flex-col gap-4">
                    <PasswordField
                        control={form.control}
                        name="newPassword"
                        label="Type new password"
                        showPasswordRequirements
                        disabled={isPending}
                        onNext={() => form.setFocus('confirmNewPassword')}
                    />
                    <PasswordField
                        control={form.control}
                        name="confirmNewPassword"
                        label="Re-type new password"
                        disabled={isPending}
                        onGo={() => void submit()}
                    />
                </View>

                {submitError ? (
                    <Text
                        role="alert"
                        className="text-destructive text-sm leading-[20px]"
                    >
                        {submitError}
                    </Text>
                ) : null}

                <SettingsFormActions
                    onCancel={handleCancel}
                    onSubmit={() => void submit()}
                    isPending={isPending}
                    isSubmitDisabled={!form.formState.isDirty || isPending}
                />
            </View>
        </Form>
    );
}
