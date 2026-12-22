import type { GetEventFightResponse } from '@/entities/event';

import type { FansVsJudgesRequest } from '@/shared/api/mock/fans-vs-judges/fans-vs-judges';

export function toFightRequest(
    fight: GetEventFightResponse['fight'],
): FansVsJudgesRequest {
    const roundCount = Number.parseInt(fight.rounds ?? '', 10);
    return {
        fightId: fight.id,
        roundCount: Math.max(roundCount || 0, 0),
        winner:
            fight.winnerId === fight.fighter1.id
                ? 'left'
                : fight.winnerId === fight.fighter2.id
                  ? 'right'
                  : null,
    };
}
