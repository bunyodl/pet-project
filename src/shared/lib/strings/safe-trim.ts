export function safeTrim(value: string | null | undefined): string {
    return value?.trim() ?? '';
}
