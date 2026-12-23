import type { EventSummaryResponse } from '@/entities/event';

import type { HubSort } from '../types/hub-list.type';

const SCORE_STEP = 7919;
const SCORE_RANGE = 1000;

function mockFollowerScore(event: EventSummaryResponse) {
    return (event.id * SCORE_STEP) % SCORE_RANGE;
}

export function sortEvents(events: EventSummaryResponse[], sort: HubSort) {
    if (sort === 'soonest') {
        return events;
    }
    return [...events].sort((a, b) => mockFollowerScore(b) - mockFollowerScore(a));
}
