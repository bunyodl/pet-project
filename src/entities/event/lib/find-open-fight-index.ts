import type { FightDetailsResponse } from '@/entities/fighter';

interface FindOpenFightIndexParams {
    openFightId: number | null;
    fights: FightDetailsResponse[];
}

export function findOpenFightIndex({
    openFightId,
    fights,
}: FindOpenFightIndexParams) {
    if (openFightId === null) return null;

    const fightIndex = fights.findIndex(f => f.id === openFightId);

    return fightIndex === -1 ? null : fightIndex;
}
