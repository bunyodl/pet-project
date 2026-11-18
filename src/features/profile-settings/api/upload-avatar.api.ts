import { authenticatedApiClient } from '@/entities/user';

import { UPLOAD_DESTINATIONS } from '@/shared/config/upload-destinations';
import type { APIResponse } from '@/shared/types/api-response';
import { isErrorResponse } from '@/shared/utils/is-error-response';

import type { PickedAvatar } from '../model/types/picked-avatar.type';

const UPLOAD_ERROR_MESSAGE = 'Failed to upload file. Please try again.';

/**
 * Uploads an avatar the form already validated (type and size) and returns
 * its URL. The file part is React Native's local-file form: `FormData` reads
 * it from `uri` when the request goes out.
 */
export async function uploadAvatar(file: PickedAvatar): Promise<string> {
    const formData = new FormData();
    formData.append('file', {
        uri: file.uri,
        name: file.name,
        type: file.type,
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
