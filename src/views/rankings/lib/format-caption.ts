import { formatDateOnly } from '@/shared/lib/dates/format-date-only';

const CAPTION = 'From published organization rankings';

export function formatCaption(updatedAt: string | null | undefined): string {
    const updated = formatDateOnly(updatedAt, {
        month: 'short',
        day: 'numeric',
    });
    return updated ? `${CAPTION} · Updated ${updated}` : CAPTION;
}
