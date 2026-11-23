import { getEventFightOutcome } from '@/entities/event';
import type { FightDetailsResponse } from '@/entities/fighter';

import {
    type EventScheduleParams,
    isPredictionsLocked,
} from './is-predictions-locked';

export type FightPredictionAvailability = 'open' | 'locked' | 'finished';

interface FightPredictionAvailabilityParams extends EventScheduleParams {
    fight: FightDetailsResponse;
}

export function getFightPredictionAvailability({
    fight,
    startsAt,
    eventTime,
    now,
}: FightPredictionAvailabilityParams): FightPredictionAvailability {
    const { resultOutcome } = getEventFightOutcome(fight);

    if (resultOutcome !== 'pending') {
        return 'finished';
    }

    if (isPredictionsLocked({ startsAt, eventTime, now })) {
        return 'locked';
    }

    return 'open';
}
