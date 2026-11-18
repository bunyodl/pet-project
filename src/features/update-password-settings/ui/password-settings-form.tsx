import type { Control, FieldPath } from 'react-hook-form';
import { View } from 'react-native';

import { FloatingLabelPasswordInput } from '@/shared/ui/floating-label-input';
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormMessage,
    toTextInputProps,
} from '@/shared/ui/form';
import { SettingsFormActions } from '@/shared/ui/settings-form-actions';
import { Text } from '@/shared/ui/text';

import { usePasswordSettingsForm } from '../model/hooks/use-password-settings-form';
import type { PasswordSettingsFormData } from '../model/schemas/password-settings.schema';

interface PasswordFieldProps {
    control: Control<PasswordSettingsFormData>;
    name: FieldPath<PasswordSettingsFormData>;
    label: string;
    isCurrent?: boolean;
    showPasswordRequirements?: boolean;
    disabled: boolean;
    onNext?: () => void;
    onGo?: () => void;
}

function PasswordField({
    control,
    name,
    label,
    isCurrent = false,
    showPasswordRequirements = false,
    disabled,
    onNext,
    onGo,
}: PasswordFieldProps) {
    return (
        <FormField
            control={control}
            name={name}
            render={({ field }) => (
                <FormItem>
                    <FormControl>
                        <FloatingLabelPasswordInput
                            label={label}
                            autoComplete={
                                isCurrent ? 'current-password' : 'new-password'
                            }
                            textContentType={
                                isCurrent ? 'password' : 'newPassword'
                            }
                            returnKeyType={onGo ? 'go' : 'next'}
                            onSubmitEditing={onGo ?? onNext}
                            submitBehavior={onGo ? 'blurAndSubmit' : 'submit'}
                            showPasswordRequirements={showPasswordRequirements}
                            disabled={disabled}
                            {...toTextInputProps(field)}
                        />
                    </FormControl>
                    <FormMessage className="px-6" />
                </FormItem>
            )}
        />
    );
}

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
