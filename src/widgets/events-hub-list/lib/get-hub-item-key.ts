import type { HubItem } from '../types/hub-list.type';

export function getHubItemKey(item: HubItem) {
    if (item.kind === 'month') {
        return `month-${item.label}`;
    }
    return `${item.kind}-${item.event.id}`;
}
