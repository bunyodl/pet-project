export type FollowKind = 'fighter' | 'organization';

export type FollowedItem = {
    slug: string;
    name: string;
    meta: string;
    avatarUri: string | null;
    followedAt: string;
    notifyOnAnnounce?: boolean;
};

export type FollowChange = {
    id: string;
    kind: FollowKind;
    slug: string;
    following: boolean;
};
