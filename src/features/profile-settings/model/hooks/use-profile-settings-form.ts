import { zodResolver } from '@hookform/resolvers/zod';
import { type Href, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner-native';

import { useGetCurrentUser } from '@/entities/user';

import { requireOnline } from '@/shared/lib/offline/require-online';
import { extractApiErrorMessage } from '@/shared/utils/extract-api-error';

import {
    type ProfileSettingsFormData,
    profileSettingsSchema,
} from '../schemas/profile-settings.schema';
import {
    type UpdateProfileSettingsMutationInput,
    useUpdateProfileSettingsMutation,
} from './use-update-profile-settings-mutation';

const FORM_INITIAL_VALUES: ProfileSettingsFormData = {
    username: '',
    avatar: null,
};

export function useProfileSettingsForm() {
    const router = useRouter();
    const [submitError, setSubmitError] = useState<string | null>(null);
    const currentUserQuery = useGetCurrentUser();
    const updateProfileSettingsMutation = useUpdateProfileSettingsMutation();

    const form = useForm<ProfileSettingsFormData>({
        resolver: zodResolver(profileSettingsSchema),
        defaultValues: FORM_INITIAL_VALUES,
    });

    useEffect(() => {
        if (!currentUserQuery.data || form.formState.isDirty) {
            return;
        }

        form.reset({
            username: currentUserQuery.data.username,
            avatar: null,
        });
    }, [currentUserQuery.data, form]);

    const handleCancel = () => {
        setSubmitError(null);

        if (currentUserQuery.data) {
            form.reset({
                username: currentUserQuery.data.username,
                avatar: null,
            });
            return;
        }

        if (router.canGoBack()) {
            router.back();
            return;
        }

        router.push('/me' as Href);
    };

    const onSubmit = async (data: ProfileSettingsFormData) => {
        setSubmitError(null);

        const dirtyFields = form.formState.dirtyFields;
        const payload: UpdateProfileSettingsMutationInput = {};

        if (dirtyFields.username) {
            payload.username = data.username;
        }

        if (dirtyFields.avatar && data.avatar) {
            payload.avatar = data.avatar;
        }

        if (Object.keys(payload).length === 0) {
            return;
        }

        if (!requireOnline()) {
            return;
        }

        try {
            await updateProfileSettingsMutation.mutateAsync(payload);
        } catch (error) {
            const errorMessage = extractApiErrorMessage(
                error,
                'Failed to update profile. Please try again.',
            );
            setSubmitError(errorMessage);
            toast.error(errorMessage);
            return;
        }

        toast.success('Profile updated');
        form.reset({
            username: data.username,
            avatar: null,
        });
    };

    return {
        form,
        submitError,
        onSubmit,
        handleCancel,
        isPending: updateProfileSettingsMutation.isPending,
        isLoadingUser: currentUserQuery.isLoading,
        userEmail: currentUserQuery.data?.email ?? '',
        currentProfilePictureUrl: currentUserQuery.data?.image,
    };
}
