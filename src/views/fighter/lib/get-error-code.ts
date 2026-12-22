export function getErrorCode(error: unknown): string {
    return error instanceof Error && 'status' in error
        ? String(error.status)
        : 'unknown';
}
