import type { APIErrorResponse } from '@/shared/types/api-response';

/**
 * Extracts the message to show from an API error, preferring the nested
 * `data.message` over the envelope's top-level `message`.
 */
export function extractApiErrorMessage(
    error: unknown,
    fallbackMessage: string,
): string {
    if (!(error instanceof Error)) {
        return fallbackMessage;
    }

    if ('data' in error && error.data) {
        const apiError = error.data as Partial<APIErrorResponse>;

        if (apiError.data?.message) {
            return apiError.data.message;
        }

        if (apiError.message) {
            return apiError.message;
        }
    }

    if (error.message && error.message !== 'API Error') {
        return error.message;
    }

    return fallbackMessage;
}
