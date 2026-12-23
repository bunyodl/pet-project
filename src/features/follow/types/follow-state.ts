import type { FollowedItem, FollowKind } from '@/shared/api/mock/follow/follow';

export interface FollowState {
    fighters: FollowedItem[];
    organizations: FollowedItem[];
    pending: string[];
    orgPromptSeen: boolean;
}

export interface FollowTarget {
    kind: FollowKind;
    slug: string;
    name: string;
    meta: string;
    avatarUri: string | null;
}

export interface FollowResult {
    following: boolean;
    askNotify: boolean;
}
