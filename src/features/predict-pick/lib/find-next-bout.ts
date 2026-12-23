import type { FightDetailsResponse } from '@/shared/types/fight/fight-details-response.type';

interface FindNextBoutParams {
    bouts: FightDetailsResponse[];
    currentFightId: number;
    pickedFightIds: ReadonlySet<number>;
}

export interface NextBout {
    fight: FightDetailsResponse;
    label: string;
}

export function findNextBout({
    bouts,
    currentFightId,
    pickedFightIds,
}: FindNextBoutParams): NextBout | null {
    const start = bouts.findIndex(({ id }) => id === currentFightId);
    const following = [...bouts.slice(start + 1), ...bouts.slice(0, start)];
    const fight = following.find(
        ({ id, status }) => status === 'scheduled' && !pickedFightIds.has(id),
    );

    if (!fight) {
        return null;
    }

    const position = bouts.indexOf(fight) + 1;

    return { fight, label: `Next Bout · ${position} of ${bouts.length}` };
}
