import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, useWatch } from 'react-hook-form';

import type { UserDetails } from '@/shared/lib/session/auth-types';

import { UpdateProfileError } from '../../lib/update-profile-error';
import type { ProfileExtras } from '../../types/profile-extras.type';
import {
    type ProfileSettingsFormData,
    profileSettingsSchema,
} from '../schemas/profile-settings.schema';
import { useProfileGoBack } from './use-profile-go-back';
import { useProfileSubmit } from './use-profile-submit';
import { useUsernameAvailability } from './use-username-availability';

interface Params {
    user: UserDetails;
    extras: ProfileExtras;
    saveExtras: (extras: ProfileExtras) => Promise<void>;
}

function bannerMessageOf(error: Error | null): string | null {
    if (error instanceof UpdateProfileError && error.field) {
        return null;
    }
    return error?.message ?? null;
}

export function useProfileSettingsForm({ user, extras, saveExtras }: Params) {
    const goBack = useProfileGoBack();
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
    const { submit, mutation } = useProfileSubmit({
        form,
        dirtyFields,
        verifyUsername: availability.verify,
        saveExtras,
        onDone: goBack,
    });
    const checkingOrTaken = availability.status === 'taken' || availability.status === 'checking';

    return {
        form,
        submit,
        goBack,
        isDirty,
        isSaving: mutation.isPending,
        bannerMessage: bannerMessageOf(mutation.error),
        canSave: isDirty && isValid && !mutation.isPending && !checkingOrTaken,
        usernameStatus: availability.status,
        onUsernameLeave: availability.onLeave,
    };
}
