import { getEvents } from '@/entities/event';
import { getFighters } from '@/entities/fighter';

import { unwrap } from '@/shared/api/unwrap';

export async function getFirstUpcomingEventSlug(): Promise<string | null> {
    const page = unwrap(
        await getEvents({ status: 'scheduled', dateAsc: true, limit: 1 }),
        'Failed to fetch events',
    );
    return page.events[0]?.slug ?? null;
}

export async function getFirstFighterSlug(): Promise<string | null> {
    const page = unwrap(
        await getFighters({ limit: 1 }),
        'Failed to fetch fighters',
    );
    return page.fighters[0]?.slug ?? null;
}
