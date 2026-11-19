import { View } from 'react-native';

import { Form } from '@/shared/ui/form';
import { SettingsFormActions } from '@/shared/ui/settings-form-actions';
import { Text } from '@/shared/ui/text';

import { useProfileSettingsForm } from '../model/hooks/use-profile-settings-form';
import { ProfileSettingsFields } from './profile-settings-fields';

export function ProfileSettingsForm() {
    const {
        form,
        submitError,
        onSubmit,
        handleCancel,
        isPending,
        isLoadingUser,
        userEmail,
        currentProfilePictureUrl,
    } = useProfileSettingsForm();

    return (
        <Form {...form}>
            <View className="flex-col gap-5">
                <ProfileSettingsFields
                    isPending={isPending}
                    userEmail={userEmail}
                    currentProfilePictureUrl={currentProfilePictureUrl}
                />

                {submitError && (
                    <Text className="text-destructive text-sm leading-[20px]">
                        {submitError}
                    </Text>
                )}

                <SettingsFormActions
                    onCancel={handleCancel}
                    onSubmit={form.handleSubmit(onSubmit)}
                    isPending={isPending}
                    isSubmitDisabled={
                        !form.formState.isDirty || isPending || isLoadingUser
                    }
                />
            </View>
        </Form>
    );
}
