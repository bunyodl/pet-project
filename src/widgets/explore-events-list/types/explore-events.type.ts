import type { DISCIPLINE_FILTERS } from '../config/explore-events-config';

export type DisciplineFilter = (typeof DISCIPLINE_FILTERS)[number]['value'];

export interface ExploreEventItem {
    kind: 'event';
    key: string;
    slug: string;
    name: string;
    title: string;
    when: string;
    organization: string;
    location: string | null;
    posterUri: string | null;
}

export interface ExploreWeekItem {
    kind: 'week';
    key: string;
    label: string;
}

export type ExploreListItem = ExploreWeekItem | ExploreEventItem;

export interface ExploreMonth {
    key: string;
    year: string;
    label: string;
    count: number;
    itemIndex: number;
}
