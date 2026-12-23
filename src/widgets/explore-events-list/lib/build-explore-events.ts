import type { EventSummaryResponse } from '@/entities/event';
import { formatEventDisplayName } from '@/entities/event';

import { SHORT_MONTH_NAMES } from '@/shared/lib/dates/month-names';

import { LAST_WEEK_INDEX, WEEK_LENGTH_DAYS } from '../config/explore-events-config';
import type { ExploreEventItem, ExploreListItem, ExploreMonth } from '../types/explore-events.type';
import { formatEventWhen } from './format-event-when';
import { getEventDiscipline } from './get-event-discipline';
import { type EventMoment, getEventMoment } from './get-event-moment';

interface Group {
    key: string;
    label: string;
    month: Omit<ExploreMonth, 'count' | 'itemIndex'> | null;
    events: ExploreEventItem[];
}

const TBA_GROUP: Group = {
    key: 'tba',
    label: 'Date to be announced',
    month: null,
    events: [],
};

function weekGroup(date: Date): Omit<Group, 'events'> {
    const year = date.getFullYear();
    const monthIndex = date.getMonth();
    const month = SHORT_MONTH_NAMES[monthIndex];
    const week = Math.min(Math.floor((date.getDate() - 1) / WEEK_LENGTH_DAYS), LAST_WEEK_INDEX);
    const first = week * WEEK_LENGTH_DAYS + 1;
    const last =
        week === LAST_WEEK_INDEX
            ? new Date(year, monthIndex + 1, 0).getDate()
            : first + WEEK_LENGTH_DAYS - 1;

    return {
        key: `${year}-${monthIndex}-${week}`,
        label: `${month} ${first} – ${last}`,
        month: {
            key: `${year}-${monthIndex}`,
            year: String(year),
            label: month ?? '',
        },
    };
}

function toEventItem(event: EventSummaryResponse, when: string): ExploreEventItem {
    const discipline = getEventDiscipline(event);

    return {
        kind: 'event',
        key: String(event.id),
        slug: event.slug,
        name: event.name,
        title: formatEventDisplayName(event),
        when,
        organization: discipline
            ? `${event.organizationName} · ${discipline}`
            : event.organizationName,
        location: event.location,
        posterUri: event.posterURI,
    };
}

function timeOf(moment: EventMoment | null) {
    return moment ? moment.date.getTime() : Number.MAX_SAFE_INTEGER;
}

export function buildExploreEvents(events: EventSummaryResponse[]) {
    const groups = new Map<string, Group>();
    const seen = new Set<number>();

    const dated = events
        .filter(event => !seen.has(event.id) && seen.add(event.id))
        .map(event => ({ event, moment: getEventMoment(event) }))
        .sort((a, b) => timeOf(a.moment) - timeOf(b.moment));

    for (const { event, moment } of dated) {
        const base = moment ? weekGroup(moment.date) : TBA_GROUP;
        const group = groups.get(base.key) ?? { ...base, events: [] };
        group.events.push(toEventItem(event, formatEventWhen(moment)));
        groups.set(base.key, group);
    }

    const items: ExploreListItem[] = [];
    const months: ExploreMonth[] = [];

    for (const group of groups.values()) {
        const month = group.month && months.find(({ key }) => key === group.month?.key);
        if (month) {
            month.count += group.events.length;
        } else if (group.month) {
            months.push({ ...group.month, count: group.events.length, itemIndex: items.length });
        }
        items.push({
            kind: 'week',
            key: `week-${group.key}`,
            label: group.label,
        });
        items.push(...group.events);
    }

    return { items, months };
}
