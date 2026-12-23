import { getDateOnlyParts } from '@/shared/lib/dates/get-date-only-parts';

export function getTileDate(date: string | null): { month: string; day: string } | null {
    const parts = getDateOnlyParts(date);
    if (!parts) {
        return null;
    }
    return {
        month: parts.month.toUpperCase(),
        day: String(parts.day).padStart(2, '0'),
    };
}
