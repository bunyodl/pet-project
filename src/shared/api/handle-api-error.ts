import type { APIErrorResponse } from '@/shared/types/api-response';

export function isNotFoundResponse(response: APIErrorResponse): boolean {
    return response.code === 404 || response.code === 422;
}

export function isNotFoundError(error: unknown): boolean {
    if (!(error instanceof Error) || !('status' in error)) {
        return false;
    }

    return error.status === 404 || error.status === 422;
}
