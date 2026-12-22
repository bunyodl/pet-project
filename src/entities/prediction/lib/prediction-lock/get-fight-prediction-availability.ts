import { getEventFightOutcome } from '@/shared/lib/fight/get-event-fight-outcome';
import type { FightDetailsResponse } from '@/shared/types/fight/fight-details-response.type';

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
