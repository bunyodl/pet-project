import type { FollowedItem } from '@/shared/api/mock/follow/follow';

import type {
    FollowResult,
    FollowState,
    FollowTarget,
} from '../types/follow-state';
import { followId, isFollowingIn, listOf, withList } from './follow-state';

type ToggleOptions = { online: boolean; now: Date };

export function toggleFollow(
    state: FollowState,
    target: FollowTarget,
    { online, now }: ToggleOptions,
): { state: FollowState; result: FollowResult } {
    const { kind, slug } = target;
    const following = !isFollowingIn(state, kind, slug);
    const items = listOf(state, kind);
    const item: FollowedItem = {
        slug,
        name: target.name,
        meta: target.meta,
        avatarUri: target.avatarUri,
        followedAt: now.toISOString(),
    };
    const id = followId(kind, slug);
    const others = state.pending.filter(pendingId => pendingId !== id);
    const askNotify =
        following && kind === 'organization' && !state.orgPromptSeen;
    const next = withList(
        state,
        kind,
        following
            ? [item, ...items]
            : items.filter(existing => existing.slug !== slug),
    );

    return {
        state: {
            ...next,
            pending: online ? others : [...others, id],
            orgPromptSeen: state.orgPromptSeen || askNotify,
        },
        result: { following, askNotify },
    };
}
