import { groupFightCards, useGetEventDetails } from '@/entities/event';
import { useGetUserEventPredictions } from '@/entities/prediction';

export function useFirstUnpickedBout(
    eventSlug: string,
    enabled: boolean,
): number | null {
    const { data: details } = useGetEventDetails(eventSlug, enabled);
    const { data: picks } = useGetUserEventPredictions(eventSlug, enabled);

    if (!details || !picks) return null;

    const pickedFightIds = new Set(picks.predictions.map(p => p.fightId));
    const fight = groupFightCards({ fightCards: details.event.fightCards })
        .flatMap(group => group.fights)
        .find(
            ({ id, status }) =>
                status === 'scheduled' && !pickedFightIds.has(id),
        );

    return fight?.id ?? null;
}
