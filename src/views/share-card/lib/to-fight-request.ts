import { completedRoundCount } from '@/features/score-round';

import type { GetEventFightResponse } from '@/entities/event';

import type { FansVsJudgesRequest } from '@/shared/api/mock/fans-vs-judges/fans-vs-judges';

function winnerSide(fight: GetEventFightResponse['fight']): FansVsJudgesRequest['winner'] {
    if (fight.winnerId === fight.fighter1.id) {
        return 'left';
    }
    if (fight.winnerId === fight.fighter2.id) {
        return 'right';
    }
    return null;
}

export function toFightRequest(fight: GetEventFightResponse['fight']): FansVsJudgesRequest {
    const scheduled = Number.parseInt(fight.rounds ?? '', 10);
    return {
        fightId: fight.id,
        roundCount: completedRoundCount(Math.max(scheduled || 0, 0), fight.finishedAtRound) ?? 0,
        winner: winnerSide(fight),
    };
}
