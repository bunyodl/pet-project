import type { APIErrorResponse } from '@/shared/types/api-response';
import { extractApiErrorMessage } from '@/shared/utils/extract-api-error';

export function createAPIResponseError(
    response: APIErrorResponse,
    fallbackMessage: string,
): Error {
    return Object.assign(
        new Error(extractApiErrorMessage(response, fallbackMessage)),
        { status: response.code, data: response.data, payload: response },
    );
}
