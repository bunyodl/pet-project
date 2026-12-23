export function asColor(value: string | number | undefined): string | undefined {
    return typeof value === 'string' ? value : undefined;
}
