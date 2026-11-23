export function isUnauthorizedError(error: unknown): boolean {
    return Boolean(
        error &&
            typeof error === 'object' &&
            'status' in error &&
            error.status === 401,
    );
}
