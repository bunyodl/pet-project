import { File } from 'expo-file-system';

import { authenticatedApiClient } from '@/shared/api/authenticated-api-client';
import { isErrorResponse } from '@/shared/api/is-error-response';
import type { APIResponse } from '@/shared/types/api-response';

import { UPLOAD_DESTINATIONS } from '../config/upload-destinations';
import type { PickedAvatar } from '../types/picked-avatar.type';

const UPLOAD_ERROR_MESSAGE = "We couldn't upload your photo. Try again.";

// expo/fetch cannot send a { uri } file part: send an object with bytes() read from the file.
export async function uploadAvatar(file: PickedAvatar): Promise<string> {
    const local = new File(file.uri);
    const formData = new FormData();
    formData.append('file', {
        name: file.name,
        type: file.type,
        bytes: () => local.bytes(),
    } as unknown as Blob);
    formData.append('destination', UPLOAD_DESTINATIONS.profile);

    const response = await authenticatedApiClient<APIResponse<{ uploadedFileURI: string }>>(
        '/file-management/files',
        { method: 'POST', body: formData },
    );

    if (isErrorResponse(response) || !response.data.uploadedFileURI) {
        throw new Error(UPLOAD_ERROR_MESSAGE);
    }

    return response.data.uploadedFileURI;
}
