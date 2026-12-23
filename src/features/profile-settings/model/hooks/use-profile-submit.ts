import { useRef } from 'react';
import type { FormState, UseFormReturn } from 'react-hook-form';

import { showToast } from '@/shared/ui/show-toast';

import { toUpdatePayload } from '../../lib/to-update-payload';
import { UpdateProfileError } from '../../lib/update-profile-error';
import type { ProfileExtras } from '../../types/profile-extras.type';
import type { ProfileSettingsFormData } from '../schemas/profile-settings.schema';
import { useUpdateProfileSettingsMutation } from './use-update-profile-settings-mutation';

interface ProfileSubmitOptions {
    form: UseFormReturn<ProfileSettingsFormData>;
    dirtyFields: FormState<ProfileSettingsFormData>['dirtyFields'];
    verifyUsername: () => Promise<boolean>;
    saveExtras: (extras: ProfileExtras) => Promise<void>;
    onDone: () => void;
}

export function useProfileSubmit({
    form,
    dirtyFields,
    verifyUsername,
    saveExtras,
    onDone,
}: ProfileSubmitOptions) {
    const mutation = useUpdateProfileSettingsMutation();
    const sending = useRef(false);

    const save = async (data: ProfileSettingsFormData) => {
        const payload = toUpdatePayload(dirtyFields, data);
        if (Object.keys(payload).length > 0) {
            await mutation.mutateAsync(payload);
        }
        if (dirtyFields.city || dirtyFields.bio) {
            await saveExtras({ city: data.city, bio: data.bio });
        }
        showToast({ message: 'Profile updated' });
        onDone();
    };

    const submit = form.handleSubmit(async data => {
        if (sending.current) {
            return;
        }
        sending.current = true;
        try {
            if (await verifyUsername()) {
                await save(data);
            }
        } catch (error) {
            if (error instanceof UpdateProfileError && error.field) {
                form.setError(error.field, { type: 'server', message: error.message });
            }
        } finally {
            sending.current = false;
        }
    });

    return { submit, mutation };
}
