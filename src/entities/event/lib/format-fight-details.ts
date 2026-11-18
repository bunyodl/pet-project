import type { FightDetailsResponse } from '@/entities/fighter';

import { formatFightTime } from '@/shared/utils/format-fight-time';
import { formatResultLead } from '@/shared/utils/format-result-lead';
import { safeTrim } from '@/shared/utils/safe-trim';

/**
 * Formats a fight result label with the finish time when both values exist.
 *
 * @param fight - Fight details containing result and finish metadata.
 * @returns Combined result string such as "KO/TKO, Punches | R2 4:59", or an empty string if unavailable.
 */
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

/**
 * Builds a display title for a fight card.
 *
 * Title fights prefer the explicit title when available, otherwise the label is
 * derived from the weight class and whether the fight is for a championship.
 *
 * @param fight - Fight details containing title and weight class metadata.
 * @returns Human-readable fight title for the event UI.
 */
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

/**
 * Formats the scheduled rounds count into a user-facing label.
 *
 * @param rounds - Number of scheduled rounds as a string.
 * @returns Singular or plural rounds label, or `null` when rounds are missing.
 */
export function formatRoundsLabel(rounds: string | null): string | null {
    if (!rounds) return null;
    return Number(rounds) === 1 ? '1 round' : `${rounds} rounds`;
}
