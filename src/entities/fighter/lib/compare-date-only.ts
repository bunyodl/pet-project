import { parseDateOnly } from '@/shared/lib/dates/parse-date-only';

export function compareDateOnly(
    a: string | null | undefined,
    b: string | null | undefined,
): number {
    const dateA = parseDateOnly(a)?.getTime() ?? 0;
    const dateB = parseDateOnly(b)?.getTime() ?? 0;
    return dateA - dateB;
}
