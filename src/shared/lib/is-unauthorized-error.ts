/** Detects a 401 surfaced as a thrown error by the API client. */
export function isUnauthorizedError(error: unknown): boolean {
    return Boolean(
        error &&
            typeof error === 'object' &&
            'status' in error &&
            error.status === 401,
    );
}
