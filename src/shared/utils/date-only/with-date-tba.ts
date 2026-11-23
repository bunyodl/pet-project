const DATE_TBA = 'Date TBA';

export function withDateTBA(
    formatter: () => string | null | undefined,
): string {
    return formatter() ?? DATE_TBA;
}
