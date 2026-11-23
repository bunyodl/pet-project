import { extractApiErrorMessage } from '@/shared/api/extract-api-error';
import type { APIErrorResponse } from '@/shared/types/api-response';

export function createAPIResponseError(
    response: APIErrorResponse,
    fallbackMessage: string,
): Error {
    return Object.assign(
        new Error(extractApiErrorMessage(response, fallbackMessage)),
        { status: response.code, data: response.data, payload: response },
    );
}
