import type { FightDetailsResponse } from '@/shared/types/fight/fight-details-response.type';

const FALLBACK_LABEL = 'Bout';

function formatRounds(rounds: string | null): string | null {
    if (!rounds) {
        return null;
    }

    return Number(rounds) === 1 ? '1 Round' : `${rounds} Rounds`;
}

export function getBoutLabel(fight: FightDetailsResponse, prefix?: string): string {
    const parts = [prefix, fight.weightClass, formatRounds(fight.rounds)];

    return parts.filter(Boolean).join(' · ') || FALLBACK_LABEL;
}

export function getCancelledBoutLabel(fight: FightDetailsResponse): string {
    return fight.weightClass ?? FALLBACK_LABEL;
}
