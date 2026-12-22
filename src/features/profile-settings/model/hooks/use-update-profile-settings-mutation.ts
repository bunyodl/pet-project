import { useMutation, useQueryClient } from '@tanstack/react-query';

import { predictionQueryKeys } from '@/entities/prediction';

import { authClient } from '@/shared/lib/session/auth-client';
import { userQueryKeys } from '@/shared/lib/user-query-keys';

import { uploadAvatar } from '../../api/upload-avatar.api';
import { isAllowedUploadedFileUrl } from '../../config/uploaded-file-hosts';
import { exists } from '../../lib/exists';
import { toUpdateProfileError } from '../../lib/update-profile-error';
import type { PickedAvatar } from '../../types/picked-avatar.type';

export interface UpdateProfileSettingsMutationInput {
    name?: string;
    username?: string;
    avatar?: PickedAvatar;
}

export function useUpdateProfileSettingsMutation() {
    const queryClient = useQueryClient();

    return useMutation({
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

            const { error } = await authClient.updateUser({
                ...(exists(payload.name) && { name: payload.name }),
                ...(exists(payload.username) && {
                    username: payload.username,
                }),
                ...(exists(image) && { image }),
            });

            if (error) {
                throw toUpdateProfileError(error);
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
