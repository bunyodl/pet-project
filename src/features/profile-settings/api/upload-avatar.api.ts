import { File } from 'expo-file-system';

import { authenticatedApiClient } from '@/entities/user';

import { UPLOAD_DESTINATIONS } from '@/shared/config/upload-destinations';
import type { APIResponse } from '@/shared/types/api-response';
import { isErrorResponse } from '@/shared/utils/is-error-response';

import type { PickedAvatar } from '../model/types/picked-avatar.type';

const UPLOAD_ERROR_MESSAGE = 'Failed to upload file. Please try again.';

/**
 * Uploads an avatar the form already validated (type and size) and returns
 * its URL. `expo/fetch` cannot send React Native's `{ uri }` file part, so the
 * part is an object with `bytes()` read from the local file; name and type
 * are the ones the form checked, not the temp file's.
 */
export async function uploadAvatar(file: PickedAvatar): Promise<string> {
    const local = new File(file.uri);
    const formData = new FormData();
    formData.append('file', {
        name: file.name,
        type: file.type,
        bytes: () => local.bytes(),
    } as unknown as Blob);
    formData.append('destination', UPLOAD_DESTINATIONS.profile);

    const response = await authenticatedApiClient<
        APIResponse<{ uploadedFileURI: string }>
    >('/file-management/files', { method: 'POST', body: formData });

    if (isErrorResponse(response) || !response.data.uploadedFileURI) {
        throw new Error(UPLOAD_ERROR_MESSAGE);
    }

    return response.data.uploadedFileURI;
}
