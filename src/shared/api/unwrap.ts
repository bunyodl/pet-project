import { isErrorResponse } from '@/shared/api/is-error-response';
import type {
    APIErrorResponse,
    APIResponse,
} from '@/shared/types/api-response';

export function unwrap<T>(
    response: APIResponse<T> | APIErrorResponse,
    fallbackMessage: string,
): T {
    if (isErrorResponse(response)) {
        throw new Error(response.message || fallbackMessage);
    }

    return response.data;
}
