import { EVENT_TABS, type EventTab } from '../config/event-tabs';

export function isEventTab(value: unknown): value is EventTab {
    return EVENT_TABS.some(tab => tab.value === value);
}
