import type { FightDetailsResponse } from '@/entities/fighter';

import { formatFightTime } from '@/shared/lib/strings/format-fight-time';

const UNSPECIFIED = 'Result Unspecified';

export function formatResultMethod(fight: FightDetailsResponse): string {
    const result = fight.result ?? UNSPECIFIED;
    const method = fight.lead ? `${result} (${fight.lead})` : result;
    const time = formatFightTime(fight.finishedAtRound, fight.finishedAtTime);

    return time ? `${method} · ${time}` : method;
}
