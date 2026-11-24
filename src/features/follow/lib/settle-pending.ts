import type { FollowChange } from '@/shared/api/mock/follow/follow';

import type { FollowState } from '../types/follow-state';
import { followId, isFollowingIn } from './follow-state';

export function pendingChanges(state: FollowState): FollowChange[] {
    return state.pending.flatMap(id => {
        const split = id.indexOf(':');
        const kind = id.slice(0, split);
        const slug = id.slice(split + 1);
        if (kind !== 'fighter' && kind !== 'organization') return [];
        const following = isFollowingIn(state, kind, slug);
        return [{ id, kind, slug, following }];
    });
}

export function settle(
    state: FollowState,
    sent: FollowChange[],
): { state: FollowState; count: number } {
    const settled = new Set(
        sent
            .filter(
                change =>
                    isFollowingIn(state, change.kind, change.slug) ===
                    change.following,
            )
            .map(change => followId(change.kind, change.slug)),
    );
    return {
        state: {
            ...state,
            pending: state.pending.filter(id => !settled.has(id)),
        },
        count: settled.size,
    };
}
