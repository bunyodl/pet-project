import { buildHubItems } from '../lib/build-hub-items';
import { useScheduledEvents } from '../model/hooks/use-scheduled-events';
import type { HubFilters } from '../types/hub-list.type';
import { HubList } from './hub-list';

export function UpcomingPanel({ filters }: { filters: HubFilters }) {
    const feed = useScheduledEvents(filters);
    const items = buildHubItems(feed.upcomingEvents, true);

    return <HubList feed={feed} items={items} mode="upcoming" now={feed.now} />;
}
