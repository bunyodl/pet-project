import { formatDateOnly } from '@/shared/lib/dates/format-date-only';

export function formatDay(iso: string, withYear = false): string {
    return (
        formatDateOnly(iso, {
            month: 'short',
            day: 'numeric',
            year: withYear ? 'numeric' : undefined,
        }) ?? ''
    );
}
