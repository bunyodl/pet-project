import type { EventSummaryResponse } from '@/entities/event';

import type { DisciplineFilter } from '../types/explore-events.type';
import { getEventDiscipline } from './get-event-discipline';

export function matchesDiscipline(
    event: EventSummaryResponse,
    filter: DisciplineFilter,
): boolean {
    return filter === 'all' || getEventDiscipline(event) === filter;
}
