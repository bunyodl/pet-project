import type { FollowedItem, FollowKind } from '@/shared/api/mock/follow/follow';

import type { FollowState } from '../types/follow-state';

export const emptyFollowState: FollowState = {
    fighters: [],
    organizations: [],
    pending: [],
    orgPromptSeen: false,
};

export function followId(kind: FollowKind, slug: string): string {
    return `${kind}:${slug}`;
}

export function listOf(state: FollowState, kind: FollowKind): FollowedItem[] {
    return kind === 'fighter' ? state.fighters : state.organizations;
}

export function withList(state: FollowState, kind: FollowKind, items: FollowedItem[]): FollowState {
    return kind === 'fighter' ? { ...state, fighters: items } : { ...state, organizations: items };
}

export function withPending(state: FollowState, id: string): FollowState {
    return state.pending.includes(id) ? state : { ...state, pending: [...state.pending, id] };
}

export function isFollowingIn(state: FollowState, kind: FollowKind, slug: string): boolean {
    return listOf(state, kind).some(item => item.slug === slug);
}
