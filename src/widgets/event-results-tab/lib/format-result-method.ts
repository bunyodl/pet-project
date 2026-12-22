import { formatFightTime } from '@/shared/lib/strings/format-fight-time';
import type { FightDetailsResponse } from '@/shared/types/fight/fight-details-response.type';

const UNSPECIFIED = 'Result Unspecified';

export function formatResultMethod(fight: FightDetailsResponse): string {
    const result = fight.result ?? UNSPECIFIED;
    const method = fight.lead ? `${result} (${fight.lead})` : result;
    const time = formatFightTime(fight.finishedAtRound, fight.finishedAtTime);

    return time ? `${method} · ${time}` : method;
}
