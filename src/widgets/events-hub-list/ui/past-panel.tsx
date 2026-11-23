import { useNow } from '@/shared/hooks/use-now';

import { CLOCK_STEP_MS } from '../config/hub-list-config';
import { buildHubItems } from '../lib/build-hub-items';
import { useHubEvents } from '../model/hooks/use-hub-events';
import type { HubFilters } from '../types/hub-list.type';
import { HubList } from './hub-list';

export function PastPanel({ filters }: { filters: HubFilters }) {
    const now = useNow(CLOCK_STEP_MS);
    const feed = useHubEvents('finished', filters);
    const items = buildHubItems(feed.events, false);

    return <HubList feed={feed} items={items} mode="past" now={now} />;
}
