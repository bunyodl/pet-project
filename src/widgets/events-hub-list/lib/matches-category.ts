import { type EventSummaryResponse, getEventCategory } from '@/entities/event';

import { ALL_CATEGORIES } from '../config/hub-list-config';

export function matchesCategory(event: EventSummaryResponse, category: string) {
    if (category === ALL_CATEGORIES) {
        return true;
    }
    const word = new RegExp(`\b${category}\b`, 'i');
    return word.test(getEventCategory(event.name));
}
