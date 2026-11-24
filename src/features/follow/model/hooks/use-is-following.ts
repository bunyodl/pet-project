import type { FollowKind } from '@/shared/api/mock/follow/follow';

import { followId, isFollowingIn } from '../../lib/follow-state';
import { useFollowState } from './use-follow-state';

export function useIsFollowing(
    kind: FollowKind,
    slug: string,
): { following: boolean; queued: boolean } {
    const state = useFollowState();
    return {
        following: isFollowingIn(state, kind, slug),
        queued: state.pending.includes(followId(kind, slug)),
    };
}
