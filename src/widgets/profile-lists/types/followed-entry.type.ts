import type { FollowedItem, FollowKind } from '@/shared/api/mock/follow/follow';

export interface FollowedEntry {
    kind: FollowKind;
    item: FollowedItem;
}
