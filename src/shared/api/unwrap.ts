import type {
    APIErrorResponse,
    APIResponse,
} from '@/shared/types/api-response';
import { isErrorResponse } from '@/shared/utils/is-error-response';

export function unwrap<T>(
    response: APIResponse<T> | APIErrorResponse,
    fallbackMessage: string,
): T {
    if (isErrorResponse(response)) {
        throw new Error(response.message || fallbackMessage);
    }

    return response.data;
}
