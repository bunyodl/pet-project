const REFERENCE_LENGTH = 6;
const BASE_36 = 36;

export function httpStatusOf(error: unknown): number | null {
    return error instanceof Error &&
        'status' in error &&
        typeof error.status === 'number'
        ? error.status
        : null;
}

export function shortReference(timestamp: number): string {
    const code = timestamp
        .toString(BASE_36)
        .toUpperCase()
        .slice(-REFERENCE_LENGTH)
        .padStart(REFERENCE_LENGTH, '0');
    return `${code.slice(0, 4)}-${code.slice(4)}`;
}

export function formatErrorCode(
    status: number | null,
    reference: string,
): string {
    const ref = `Ref ${reference}`;
    return status === null ? ref : `Error ${status} · ${ref}`;
}
