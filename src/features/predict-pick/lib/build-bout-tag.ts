import type { FightDetailsResponse } from '@/shared/types/fight/fight-details-response.type';

function formatRounds(rounds: string | null): string | null {
    if (!rounds) {
        return null;
    }

    return Number(rounds) === 1 ? '1 Round' : `${rounds} Rounds`;
}

export function buildBoutTag(fight: FightDetailsResponse): string {
    return [fight.cardType, fight.weightClass, formatRounds(fight.rounds)]
        .filter(Boolean)
        .join(' · ');
}
