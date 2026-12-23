import type { FighterDetailsResponse } from '@/entities/fighter';

interface FindFightEventSlugParams {
    fighterDetails: FighterDetailsResponse;
    fightId: number;
}

export function findFightEventSlug({
    fighterDetails,
    fightId,
}: FindFightEventSlugParams): string | undefined {
    for (const record of fighterDetails.fightingRecords) {
        const fights = record.fights;
        if (!fights) {
            continue;
        }

        const match = [
            ...fights.scheduledFights,
            ...fights.proFights,
            ...fights.amateurFights,
            ...fights.cancelledFights,
        ].find(({ id }) => id === fightId);

        if (match) {
            return match.eventSlug;
        }
    }

    return undefined;
}
