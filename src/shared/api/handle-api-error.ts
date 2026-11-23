// The web's handleApiError is not ported: it calls Next's notFound() and
// rethrows Next's internal errors, neither of which exists here.
import type { APIErrorResponse } from '@/shared/types/api-response';

// The API answers "not found" with 422 (code 1000); 404 is kept as on the web.
export function isNotFoundResponse(response: APIErrorResponse): boolean {
    return response.code === 404 || response.code === 422;
}

export function isNotFoundError(error: unknown): boolean {
    if (!(error instanceof Error) || !('status' in error)) return false;

    return error.status === 404 || error.status === 422;
}
