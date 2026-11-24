import type { FollowedItem, FollowKind } from '@/shared/api/mock/follow/follow';

export type FollowState = {
    fighters: FollowedItem[];
    organizations: FollowedItem[];
    pending: string[];
    orgPromptSeen: boolean;
};

export type FollowTarget = {
    kind: FollowKind;
    slug: string;
    name: string;
    meta: string;
    avatarUri: string | null;
};

export type FollowResult = {
    following: boolean;
    askNotify: boolean;
};
