import type {
    APIErrorResponse,
    APIResponse,
} from '@/shared/types/api-response';

/** True for null data with code >= 300, or for any code >= 400. */
export function isErrorResponse<T>(
    response: APIResponse<T> | APIErrorResponse,
): response is APIErrorResponse {
    return (
        (response.data === null && response.code >= 300) || response.code >= 400
    );
}
