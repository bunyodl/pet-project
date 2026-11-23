import { useMutation, useQueryClient } from '@tanstack/react-query';

import { predictionQueryKeys } from '@/entities/prediction';
import { userQueryKeys } from '@/entities/user';

import { authClient } from '@/shared/lib/session/auth-client';
import { getAuthErrorMessage } from '@/shared/lib/session/auth-errors';
import { exists } from '@/shared/utils/exists';

import { uploadAvatar } from '../../api/upload-avatar.api';
import { isAllowedUploadedFileUrl } from '../../config/uploaded-file-hosts';
import type { PickedAvatar } from '../types/picked-avatar.type';

export interface UpdateProfileSettingsMutationInput {
    username?: string;
    avatar?: PickedAvatar;
}

const DEFAULT_ERROR_MESSAGE = 'Failed to update profile. Please try again.';

export function useUpdateProfileSettingsMutation() {
    const queryClient = useQueryClient();

    return useMutation({
        // The form shows the failure itself, inline and as a toast.
        meta: { silentError: true },
        mutationFn: async (payload: UpdateProfileSettingsMutationInput) => {
            const image = payload.avatar
                ? await uploadAvatar(payload.avatar)
                : undefined;

            if (exists(image) && !isAllowedUploadedFileUrl(image)) {
                throw new Error(
                    'We could not process your profile picture. Please try uploading it again.',
                );
            }

            // A replaced avatar stays in the bucket: file deletes are
            // admin-only on the API.
            const { error } = await authClient.updateUser({
                ...(exists(payload.username) && {
                    username: payload.username,
                }),
                ...(exists(image) && { image }),
            });

            if (error) {
                throw new Error(
                    getAuthErrorMessage(error, DEFAULT_ERROR_MESSAGE),
                );
            }
        },
        onSuccess: async () => {
            await Promise.all([
                queryClient.invalidateQueries({ queryKey: userQueryKeys.me() }),
                queryClient.invalidateQueries({
                    queryKey: predictionQueryKeys.profile(),
                }),
            ]);
        },
    });
}
