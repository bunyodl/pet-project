export type RecentViewKind = 'fighter' | 'event' | 'organization';

export interface RecentView {
    kind: RecentViewKind;
    slug: string;
    name: string;
}
