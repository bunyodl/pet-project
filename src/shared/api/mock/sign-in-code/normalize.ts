export function normalizeCode(code: string): string {
    return code.replace(/[^a-z0-9]/gi, '').toUpperCase();
}

export function normalizeIdentifier(identifier: string): string {
    return identifier.trim().toLowerCase();
}
