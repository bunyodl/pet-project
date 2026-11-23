import type { FollowedItem, FollowKind } from '@/shared/api/mock/follow/follow';

import { listOf } from '../../lib/follow-state';
import { useFollowState } from './use-follow-state';

export function useFollowing(kind: FollowKind): FollowedItem[] {
    return listOf(useFollowState(), kind);
}
