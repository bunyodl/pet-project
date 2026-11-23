import { getEventFightOutcome } from '@/entities/event';
import type { FightDetailsResponse } from '@/entities/fighter';

import type { CommunityPredictionPhase } from '../../model/community-prediction-view';

export function getCommunityPhase({
    fight,
    isPredictionOpen,
}: {
    fight: FightDetailsResponse;
    isPredictionOpen: boolean;
}): Exclude<CommunityPredictionPhase, 'empty'> {
    if (getEventFightOutcome(fight).resultOutcome !== 'pending')
        return 'result';

    return isPredictionOpen ? 'open' : 'locked';
}
