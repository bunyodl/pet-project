export type FollowKind = 'fighter' | 'organization';

export interface FollowedItem {
    slug: string;
    name: string;
    meta: string;
    avatarUri: string | null;
    followedAt: string;
    notifyOnAnnounce?: boolean;
}

export interface FollowChange {
    id: string;
    kind: FollowKind;
    slug: string;
    following: boolean;
}
