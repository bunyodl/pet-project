import type { EventSummaryResponse } from '@/entities/event';

import type { HubItem } from '../types/hub-list.type';
import { formatMonthLabel } from './format-event-date';

export function buildHubItems(
    events: EventSummaryResponse[],
    withFeatured: boolean,
): HubItem[] {
    const items: HubItem[] = [];
    const featured = withFeatured
        ? events.find(event => event.featured)
        : undefined;
    if (featured) items.push({ kind: 'featured', event: featured });

    let month: string | null = null;
    for (const event of events) {
        const label = formatMonthLabel(event);
        if (label !== month) {
            month = label;
            items.push({ kind: 'month', label });
        }
        items.push({ kind: 'event', event });
    }
    return items;
}
