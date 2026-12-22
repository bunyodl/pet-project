import type { FollowedItem, FollowKind } from '@/shared/api/mock/follow/follow';

export type FollowedEntry = {
    kind: FollowKind;
    item: FollowedItem;
};
