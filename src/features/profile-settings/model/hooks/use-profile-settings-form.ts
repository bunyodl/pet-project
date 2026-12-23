import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'expo-router';
import { useRef } from 'react';
import { useForm, useWatch } from 'react-hook-form';

import { routes } from '@/shared/config/routes';
import type { UserDetails } from '@/shared/lib/session/auth-types';
import { showToast } from '@/shared/ui/show-toast';

import { toUpdatePayload } from '../../lib/to-update-payload';
import { UpdateProfileError } from '../../lib/update-profile-error';
import type { ProfileExtras } from '../../types/profile-extras.type';
import {
    type ProfileSettingsFormData,
    profileSettingsSchema,
} from '../schemas/profile-settings.schema';
import { useUpdateProfileSettingsMutation } from './use-update-profile-settings-mutation';
import { useUsernameAvailability } from './use-username-availability';

interface Params {
    user: UserDetails;
    extras: ProfileExtras;
    saveExtras: (extras: ProfileExtras) => Promise<void>;
}

export function useProfileSettingsForm({ user, extras, saveExtras }: Params) {
    const router = useRouter();
    const mutation = useUpdateProfileSettingsMutation();
    const sending = useRef(false);

    const form = useForm<ProfileSettingsFormData>({
        resolver: zodResolver(profileSettingsSchema),
        mode: 'onChange',
        defaultValues: {
            name: user.name,
            username: user.username,
            city: extras.city,
            bio: extras.bio,
            avatar: null,
        },
    });
    const { isDirty, isValid, dirtyFields } = form.formState;
    const availability = useUsernameAvailability(
        user.username,
        useWatch({ control: form.control, name: 'username' }),
    );

    const goBack = () => {
        if (router.canGoBack()) {
            router.back();
        } else {
            router.replace(routes.me);
        }
    };

    const submit = form.handleSubmit(async data => {
        if (sending.current) {
            return;
        }
        sending.current = true;
        try {
            if (!(await availability.verify())) {
                return;
            }
            const payload = toUpdatePayload(dirtyFields, data);
            if (Object.keys(payload).length > 0) {
                await mutation.mutateAsync(payload);
            }
            if (dirtyFields.city || dirtyFields.bio) {
                await saveExtras({ city: data.city, bio: data.bio });
            }
            showToast({ message: 'Profile updated' });
            goBack();
        } catch (error) {
            if (error instanceof UpdateProfileError && error.field) {
                form.setError(error.field, {
                    type: 'server',
                    message: error.message,
                });
            }
        } finally {
            sending.current = false;
        }
    });

    const serverError = mutation.error;
    const bannerMessage =
        serverError instanceof UpdateProfileError && serverError.field
            ? null
            : (serverError?.message ?? null);

    return {
        form,
        submit,
        goBack,
        isDirty,
        isSaving: mutation.isPending,
        bannerMessage,
        canSave:
            isDirty &&
            isValid &&
            !mutation.isPending &&
            availability.status !== 'taken' &&
            availability.status !== 'checking',
        usernameStatus: availability.status,
        onUsernameLeave: availability.onLeave,
    };
}
