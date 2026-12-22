export function joinParts(
    parts: ReadonlyArray<string | null | undefined>,
): string {
    return parts.filter(Boolean).join(' · ');
}
