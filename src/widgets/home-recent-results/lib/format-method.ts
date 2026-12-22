import type { FightDetailsResponse } from '@/entities/fighter';

import { formatFightTime } from '@/shared/lib/strings/format-fight-time';

const JOINER = ' · ';

function formatFinish({ result, lead }: FightDetailsResponse): string | null {
    if (!result) return lead;
    if (!lead) return result;
    return lead.startsWith(result) ? lead : `${result} (${lead})`;
}

export function formatMethod(
    fight: FightDetailsResponse,
    eventName: string,
): string {
    return [
        formatFinish(fight),
        formatFightTime(fight.finishedAtRound, fight.finishedAtTime),
        eventName,
    ]
        .filter(Boolean)
        .join(JOINER);
}
