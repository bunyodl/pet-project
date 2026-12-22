export type RecentViewKind = 'fighter' | 'event' | 'organization';

export type RecentView = {
    kind: RecentViewKind;
    slug: string;
    name: string;
};
