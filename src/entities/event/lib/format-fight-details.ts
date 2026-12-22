import { formatFightTime } from '@/shared/lib/strings/format-fight-time';
import { formatResultLead } from '@/shared/lib/strings/format-result-lead';
import type { FightDetailsResponse } from '@/shared/types/fight/fight-details-response.type';

import { safeTrim } from './safe-trim';

export function formatFightResult(fight: FightDetailsResponse): string {
    const formattedTime = formatFightTime(
        fight.finishedAtRound,
        fight.finishedAtTime,
    );
    const resultLead = formatResultLead(fight.result, fight.lead);

    if (formattedTime && resultLead) {
        return `${resultLead} | ${formattedTime}`;
    }

    return resultLead ?? '';
}

export function formatFightTitle(fight: FightDetailsResponse): string {
    const fightType = fight.isForTitle
        ? 'Championship'
        : fight.isExhibition
          ? 'Exhibition Bout'
          : 'Bout';
    const trimmedTitle = safeTrim(fight.title);

    if (fight.isForTitle && trimmedTitle) {
        return trimmedTitle;
    }

    if (fight.weightClass) {
        return `${fight.weightClass} ${fightType}`;
    }

    return fightType;
}

export function formatRoundsLabel(rounds: string | null): string | null {
    if (!rounds) return null;
    return Number(rounds) === 1 ? '1 round' : `${rounds} rounds`;
}
