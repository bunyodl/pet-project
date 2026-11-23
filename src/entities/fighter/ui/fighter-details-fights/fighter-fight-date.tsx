import { useEventDateParts } from '@/entities/event';

interface FighterFightDateProps {
    date: string | null | undefined;
    time: string | null | undefined;
    startsAt: string | null | undefined;
}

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
