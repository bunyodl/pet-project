import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner-native';

import { requireOnline } from '@/shared/lib/offline/require-online';
import { extractApiErrorMessage } from '@/shared/utils/extract-api-error';

import {
    type PasswordSettingsFormData,
    passwordSettingsSchema,
} from '../schemas/password-settings.schema';
import { useUpdatePasswordSettingsMutation } from './use-update-password-settings-mutation';

const FORM_INITIAL_VALUES: PasswordSettingsFormData = {
    currentPassword: '',
    newPassword: '',
    confirmNewPassword: '',
};

const DEFAULT_ERROR_MESSAGE = 'Failed to update password. Please try again.';

export function usePasswordSettingsForm() {
    const [submitError, setSubmitError] = useState<string | null>(null);
    const updatePassword = useUpdatePasswordSettingsMutation();

    const form = useForm<PasswordSettingsFormData>({
        resolver: zodResolver(passwordSettingsSchema),
        defaultValues: FORM_INITIAL_VALUES,
    });

    const handleCancel = () => {
        form.reset(FORM_INITIAL_VALUES);
        setSubmitError(null);
    };

    const onSubmit = async (data: PasswordSettingsFormData) => {
        setSubmitError(null);
        if (!requireOnline()) return;

        try {
            await updatePassword.mutateAsync({
                currentPassword: data.currentPassword,
                newPassword: data.newPassword,
            });
            toast.success('Password updated');
            form.reset(FORM_INITIAL_VALUES);
        } catch (error) {
            const message = extractApiErrorMessage(
                error,
                DEFAULT_ERROR_MESSAGE,
            );
            setSubmitError(message);
            toast.error(message);
        }
    };

    return {
        form,
        submitError,
        onSubmit,
        handleCancel,
        isPending: updatePassword.isPending,
    };
}
