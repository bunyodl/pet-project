import type {
    APIErrorResponse,
    APIResponse,
} from '@/shared/types/api-response';

export function isErrorResponse<T>(
    response: APIResponse<T> | APIErrorResponse,
): response is APIErrorResponse {
    return (
        (response.data === null && response.code >= 300) || response.code >= 400
    );
}
