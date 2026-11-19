import { useEventDateParts } from '@/entities/event';

interface FighterFightDateProps {
    date: string | null | undefined;
    time: string | null | undefined;
    startsAt: string | null | undefined;
}

/**
 * Viewer-local fight date ("25 Sep 2026") for fighter record rows.
 *
 * Derives the day from the event's absolute start instant so it matches the
 * event page for viewers in other time zones; falls back to the announced
 * calendar date when the start time is TBA.
 */
export function FighterFightDate({
    date,
    time,
    startsAt,
}: FighterFightDateProps) {
    const parts = useEventDateParts({
        date: date ?? null,
        time: time ?? null,
        startsAt: startsAt ?? null,
    });

    return (
        <>{parts ? `${parts.day} ${parts.month} ${parts.year}` : 'Date TBA'}</>
    );
}
